// Build a private, offline snapshot from the same approved inputs as the website.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {parseFragment} = require('parse5');
const {readBooks, manuscripts, compileCommentary} = require('../scripts/build-scriptures');
const {scriptureCatalogue} = require('../scripts/generate-share-pages');
const {toIAST} = require('../scripts/sanskrit-transliteration');

function compileWords(dictionary) {
  return Object.fromEntries(Object.entries(dictionary).map(([form, value]) => {
    const parts = Array.isArray(value) ? value : [form];
    if (!parts.length) throw Error('Empty word split for ' + form);
    return [form, parts.map(text => {
      const meaning = dictionary[text];
      if (typeof meaning !== 'string' || !meaning.trim()) throw Error('Missing word meaning for ' + text);
      return {text, roman:toIAST(text), meaning};
    })];
  }));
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
    sanskrit:compileWords(words.sanskrit), awadhi:compileWords(words.awadhi)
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
    const folder = path.join(destination,book.slug);
    fs.mkdirSync(folder, {recursive:true});
    const chapters = book.chapters.map(ch => {
      const source = sources.get(book.slug + '/' + ch.number);
      const english = source ? compileCommentary(source,ch).verses : [];
      const entries = ch.verses.map((v,i) => {
        const en = english[i];
        return {id:v.id, text:v.sanskrit, roman:v.transliteration,
          meaning:en && plainText(en.meaningHtml), explanation:en && plainText(en.explanationHtml)};
      });
      fs.writeFileSync(path.join(folder,ch.number+'.json'),JSON.stringify(entries));
      return {title:meta?.englishChapterTitles?.[ch.number-1] || ch.title,
        count:entries.length, translated:english.length, hash:ch.textSourceHash};
    });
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
  for (const dir of ['content/scriptures','content/articles']) {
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
module.exports={build,plainText,snapshot};
if (require.main === module) console.log(snapshot(path.resolve(__dirname,'..'),process.argv[2]));
