// Build a private, offline snapshot from the same approved inputs as the website.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {parseFragment} = require('parse5');
const {readBooks, manuscripts, compileCommentary} = require('../scripts/build-scriptures');
const {scriptureCatalogue} = require('../scripts/generate-share-pages');
const {toIAST} = require('../scripts/sanskrit-transliteration');

function writtenForms(text) {
  return text.normalize('NFC').replace(/[\u0951-\u0957\u1cd0-\u1cff\ua8e0-\ua8ff\u200b-\u200d]/g,'')
    .match(/[\u0900-\u0963]+/g) || [];
}

// Keep each occurrence in source order. One written form may represent
// several joined words, and repeated forms can have different meanings.
function compileGlosses(verse, rows) {
  const forms = writtenForms(verse.sanskrit);
  if (!Array.isArray(rows) || !forms.length || rows.length !== forms.length) {
    throw Error('Incomplete word meanings for ' + verse.id);
  }
  return forms.map((form, i) => {
    const row = rows[i];
    const error = 'Invalid word meaning for ' + verse.id + ' word ' + (i+1) + ' (' + form + ')';
    if (!Array.isArray(row) || row.length !== 2 || row[0] !== form) throw Error(error);
    const parts = Array.isArray(row[1]) ? row[1] : [row];
    if (!parts.length) throw Error(error);
    return parts.map(part => {
      if (!Array.isArray(part) || part.length !== 2) throw Error(error);
      const [text,meaning] = part;
      if (typeof text !== 'string' || !text.trim() || typeof meaning !== 'string' || !meaning.trim()) {
        throw Error(error);
      }
      return {text,roman:toIAST(text),meaning};
    });
  });
}

function compileWords(dictionary, {sanskrit = false} = {}) {
  const compiled = Object.fromEntries(Object.entries(dictionary).map(([form, value]) => {
    const parts = Array.isArray(value) ? value : [form];
    if (!parts.length) throw Error('Empty word split for ' + form);
    return [form, parts.map(text => {
      const meaning = dictionary[text];
      if (typeof meaning !== 'string' || !meaning.trim()) throw Error('Missing word meaning for ' + text);
      return {text, roman:toIAST(text), meaning};
    })];
  }));
  // Final m is often written as anusvāra before a consonant. Preserve
  // the spelling in the passage, and always prefer an explicit entry.
  if (sanskrit) {
    for (const [form, value] of Object.entries(dictionary)) {
      if (typeof value !== 'string' || form === 'ओं' || form === 'ओम्') continue;
      const variant = form.endsWith('म्') ? form.slice(0,-2)+'ं'
        : form.endsWith('ं') ? form.slice(0,-1)+'म्' : null;
      if (variant && !compiled[variant]) {
        compiled[variant] = [{text:variant,roman:toIAST(variant),meaning:value}];
      }
    }
  }
  return compiled;
}

function plainText(html) {
  function visit(node) {
    if (node.nodeName === '#text') return node.value;
    if (node.nodeName === 'br') return '\n';
    const text = (node.childNodes || []).map(visit).join('');
    return ['p','li','blockquote','tr'].includes(node.nodeName) ? text + '\n' : text;
  }
  return visit(parseFragment(html)).replace(/\n{3,}/g, '\n\n').trim();
}

function build(root, destination) {
  fs.mkdirSync(destination, {recursive:true});
  fs.copyFileSync(path.join(root,'scripture-reminders/labels.json'),path.join(destination,'labels.json'));
  const words = JSON.parse(fs.readFileSync(path.join(root,'scripture-reminders/word-meanings.json'),'utf8'));
  fs.writeFileSync(path.join(destination,'words.json'), JSON.stringify({
    sanskrit:compileWords(words.sanskrit,{sanskrit:true}), awadhi:compileWords(words.awadhi)
  }));
  const catalogue = new Map(scriptureCatalogue(root).map(b => [b.slug,b]));
  const sources = new Map();
  for (const doc of manuscripts(root)) {
    const key = doc.data.scriptureChapterFor + '/' + doc.data.chapter;
    if (sources.has(key)) throw Error('Duplicate chapter ' + key);
    sources.set(key, doc);
  }
  const index = readBooks(root).map(book => {
    const meta = catalogue.get(book.slug);
    const file = path.join(root,'scripture-reminders/glosses',book.slug+'.json');
    const glosses = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file,'utf8')) : {};
    const folder = path.join(destination,book.slug);
    fs.mkdirSync(folder, {recursive:true});
    const chapters = book.chapters.map(ch => {
      const source = sources.get(book.slug + '/' + ch.number);
      const english = source ? compileCommentary(source,ch).verses : [];
      const entries = ch.verses.map((v,i) => {
        const en = english[i];
        let words;
        if (Object.hasOwn(glosses,v.id)) {
          words = compileGlosses(v,glosses[v.id]);
          delete glosses[v.id];
        }
        return {id:v.id, text:v.sanskrit, roman:v.transliteration,
          meaning:en && plainText(en.meaningHtml), explanation:en && plainText(en.explanationHtml), words};
      });
      fs.writeFileSync(path.join(folder,ch.number+'.json'),JSON.stringify(entries));
      return {title:meta?.englishChapterTitles?.[ch.number-1] || ch.title,
        count:entries.length, translated:english.length, hash:ch.textSourceHash};
    });
    if (Object.keys(glosses).length) throw Error('Unknown verse in '+file+': '+Object.keys(glosses)[0]);
    const attribution = [...new Set((book.sources || []).map(s =>
      [s.author,s.license].filter(Boolean).join(' · ')).filter(Boolean))].join('\n');
    return {attribution, slug:book.slug, name:meta?.name || book.originalTitle, original:book.originalTitle,
      aliases:(meta?.searchAliases || []).join(' '), chapters};
  }).sort((a,b)=>a.name.localeCompare(b.name,'en'));
  if (!index.length) throw Error('No scriptures found');
  fs.writeFileSync(path.join(destination,'index.json'), JSON.stringify(index));
  return index;
}

function snapshot(root,cache) {
  const files = ['src/app/data/scriptures.ts','scripts/generate-share-pages.js','scripts/build-scriptures.js',
    'scripts/sanskrit-transliteration.js','scripture-reminders/library.cjs','scripture-reminders/labels.json',
    'scripture-reminders/word-meanings.json','package-lock.json'];
  for (const dir of ['content/scriptures','content/articles','scripture-reminders/glosses']) {
    files.push(...fs.readdirSync(path.join(root,dir)).sort().map(f=>dir+'/'+f));
  }
  const hash = createHash('sha256');
  for (const file of files) {
    const stat=fs.statSync(path.join(root,file));
    hash.update(JSON.stringify([file,stat.size,stat.mtimeMs,stat.ctimeMs]));
  }
  const folder=path.join(cache,'library-'+hash.digest('hex'));
  if (!fs.existsSync(path.join(folder,'index.json'))) {
    console.error('Preparing the local scripture library…');
    fs.mkdirSync(cache,{recursive:true});
    const temp=fs.mkdtempSync(path.join(cache,'prepare-'));
    try {
      build(root,temp);
      try {
        fs.renameSync(temp,folder);
      } catch (error) {
        // Two simultaneous launches can prepare the same snapshot.
        if (!fs.existsSync(path.join(folder,'index.json'))) throw error;
      }
    } finally { fs.rmSync(temp,{force:true,recursive:true}); }
  }
  return folder;
}
module.exports={build,plainText,snapshot,compileGlosses,writtenForms};
if (require.main === module) console.log(snapshot(path.resolve(__dirname,'..'),process.argv[2]));
