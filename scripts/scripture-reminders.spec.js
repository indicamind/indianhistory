const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {build,plainText,compileGlosses,writtenForms} = require('../scripture-reminders/library.cjs');
const {LANGUAGES} = require('./translation-languages');
const {toIAST} = require('./sanskrit-transliteration');
const {progress} = require('./scripture-progress');
const {writeScriptures} = require('./build-scriptures');

describe('Scripture Reminders', () => {
  it('keeps words with Vedic accent numerals intact and separates ordinary numbers', () => {
    assert.deepEqual(writtenForms('सु॒भ्व१॒॑ः क्वे॒३॒॑दानीं॒ अ१ब ॥३॥'), ['सुभ्वः','क्वेदानीं','अ','ब']);
  });
  it('preserves Vedic nasal sounds in word lookup and transliteration', () => {
    const text = 'इदꣳ सꣳ ससवाꣷसो त꣣न्व꣢३ꣳ';
    assert.deepEqual(writtenForms(text), ['इदं','सं','ससवांसो','तन्वं']);
    assert.equal(toIAST(text), 'idaṃ saṃ sasavāṃso tanvaṃ3');
  });
  it('keeps repeated words distinct and counts joined words as one source form', () => {
    const verse = {id:'1.1',sanskrit:'अ॒ग्निमी॑ळे च च ॥१॥'};
    const rows = [['अग्निमीळे',[['अग्निम्','Agni'],['ईळे','I praise']]],['च','and'],['च','also']];
    const words = compileGlosses(verse,rows);
    assert.equal(words.length,3);
    assert.deepEqual(words.flat().map(w=>w.meaning),['Agni','I praise','and','also']);
    for (const invalid of [rows.slice(1), [...rows,rows[1]], rows.slice().reverse(),
      [['अग्निमीळे',[]],...rows.slice(1)], [...rows.slice(0,2),['च',' ']]]) {
      assert.throws(()=>compileGlosses(verse,invalid),/word meaning/);
    }
  });

  it('covers each source form in the completed books and excerpts', () => {
    const excerpts = {'valmiki-ramayana':627, 'mahabharata':400, 'rigveda-samhita':629, 'panchatantra':79, 'raghuvamsa':170, 'ramcharitmanas':30, 'taittiriya-brahmana':1246, 'taittiriya-upanishad':42};
    const books = ['bhagavad-gita','amritabindupanishad','bhikshukopanishat','ishavasya-upanishad',
      'kalisantaranopanishat','mahavakyopanishat','mandukya-upanishad','pindopanishat',
      'pranavopanishat','skanda-upanishad','aitareya-upanishad','katha-upanishad',
      'kena-upanishad','mundaka-upanishad','prashna-upanishad','taittiriya-aranyaka','taittiriya-samhita','shukla-yajurveda-samhita',
      'chandogya-upanishad','kaushitaki-upanishad','shvetashvatara-upanishad',...Object.keys(excerpts)];
    for (const slug of books) {
      const {chapters} = require('../content/scriptures/'+slug+'.json');
      const glosses = require('../scripture-reminders/glosses/'+slug+'.json');
      const verses = chapters.flatMap(c=>c.verses.map(v=>({
        id:(c.reference ?? c.number)+'.'+v.number, sanskrit:v.text
      }))).slice(0,excerpts[slug]);
      for (const {id,sanskrit} of verses) {
        if (!writtenForms(sanskrit).length) continue;
        assert(glosses[id],slug+' '+id);
        const words = compileGlosses({id,sanskrit},glosses[id]);
        if (slug === 'valmiki-ramayana' && id === '1.21') {
          assert.equal(words.length,13);
          assert.equal(words[12][0].meaning,'Kaikeyī');
        }
      }
    }
  });

  it('keeps inline text, paragraph boundaries and decoded entities', () => {
    assert.equal(plainText('<p><em>A</em> &amp; B<br>C</p><p>D</p>'), 'A & B\nC\nD');
  });

  it('has localized labels for every reader control', () => {
    const locales = require('../scripture-reminders/labels.json');
    const main = fs.readFileSync(path.resolve(__dirname,'../scripture-reminders/main.swift'),'utf8');
    const used = Array.from(main.matchAll(/\blabel\("([^"]+)"\)/g), m => m[1]);
    assert(used.length > 30);
    for (const lang of LANGUAGES) for (const key of used) assert(locales[lang][key]?.trim(), lang+' '+key);
  });

  it('discovers new books, uses only published translations and respects excerpt boundaries', () => {
    const temp = path.resolve(__dirname,'../.codex-tmp');
    fs.mkdirSync(temp,{recursive:true});
    const root = fs.mkdtempSync(path.join(temp,'reader-'));
    const write = (name,text) => {
      const file = path.join(root,name);
      fs.mkdirSync(path.dirname(file),{recursive:true});
      fs.writeFileSync(file,text);
    };
    try {
      const chapter = {number:1,title:'प्रथमः',verses:[{number:1,text:'अग्निः'},{number:2,text:'सूर्यः'}]};
      const add = slug => write('content/scriptures/'+slug+'.json',JSON.stringify({slug,originalTitle:slug,chapters:[chapter]}));
      add('first');
      write('src/app/data/scriptures.ts','export const scriptureBooks = [];');
      write('scripture-reminders/labels.json','{}');
      write('scripture-reminders/glosses/first.json',JSON.stringify({'1.2':[['सूर्यः','the sun']]}));
      write('scripture-reminders/word-meanings.json',JSON.stringify({
        sanskrit:{'चैव':['च','एव'],'च':'and','एव':'indeed','वनम्':'forest','फलम्':'fruit','फलं':'result'},
        awadhi:{'जो':'who','वनम्':'forest'}
      }));
      write('content/drafts/articles/first.md','---\nscriptureChapterFor: first\nchapter: 1\n---\nPRIVATE');
      const output = path.join(root,'scripture-reminders');
      assert.equal(build(root,output)[0].chapters[0].translated,0);
      const words = JSON.parse(fs.readFileSync(path.join(output,'words.json'),'utf8'));
      assert.deepEqual(words.sanskrit['चैव'], [
        {text:'च',roman:'ca',meaning:'and'}, {text:'एव',roman:'eva',meaning:'indeed'}
      ]);
      assert.equal(words.awadhi['जो'][0].meaning,'who');
      assert.deepEqual(words.sanskrit['वनं'],[{text:'वनं',roman:'vanaṃ',meaning:'forest'}]);
      assert.equal(words.sanskrit['फलं'][0].meaning,'result');
      assert.equal(words.awadhi['वनं'],undefined);
      add('added-later');
      const hash = createHash('sha256').update(JSON.stringify(chapter)).digest('hex');
      write('content/articles/first.md', [
        '---','title: Agni','excerpt: Fire','scriptureChapterFor: first','chapter: 1',
        'textSourceHash: '+hash,'publishedThroughVerse: 1','---','## 1.1',
        '### Meaning','Fire','### Explanation','The name of Agni.','## Sources','Test'
      ].join('\n'));
      const result = build(root,output);
      assert.deepEqual(result.map(b => b.slug), ['added-later','first']);
      const verses = JSON.parse(fs.readFileSync(path.join(output,'first/1.json'),'utf8'));
      assert.equal(verses[0].meaning,'Fire');
      assert.equal(verses[1].meaning,undefined);
      assert.equal(verses[1].text,'सूर्यः');
      assert.equal(verses[0].words,undefined);
      assert.deepEqual(verses[1].words,[[{text:'सूर्यः',roman:'sūryaḥ',meaning:'the sun'}]]);
      const published = fs.readFileSync(path.join(root,'content/articles/first.md'),'utf8');
      write('content/drafts/articles/first.md',published.replace('publishedThroughVerse: 1\n','')
        .replace('## Sources','## 1.2\n### Meaning\nThe sun\n### Explanation\nThe name of Sūrya.\n## Sources'));
      const report = progress(root);
      assert.deepEqual(report.find(row=>row.book==='first'), {
        book:'first', total:2, published:1, summaryOnly:0, draftOnly:1, unwritten:0, glossed:1,
        needsGlosses:1, noForms:0, nextEnglish:'', nextGlosses:'1.1'
      });
      assert.equal(report.find(row=>row.book==='added-later').nextEnglish,'1.1');
      const site = path.join(root,'site');
      writeScriptures(root,site,{includeDrafts:false});
      const asset = name => JSON.parse(fs.readFileSync(path.join(site,name,'first/1.json'),'utf8'));
      const webChapter = asset('scriptures');
      assert.equal(webChapter.verses[0].hasWordMeanings,undefined);
      assert.equal(webChapter.verses[1].hasWordMeanings,true);
      assert.deepEqual(asset('scripture-words'),{'1.2':verses[1].words.flat()});
      assert.equal(asset('scripture-commentary').verses.length,1);
      const abridged = published.replace('publishedThroughVerse: 1','publishedThroughVerse: 1\nsummaryVerses: [1]');
      write('content/articles/first.md',abridged);
      assert.throws(()=>progress(root),/Identify abridged/);
      write('content/articles/first.md',abridged.replace('### Meaning\nFire','### Meaning\n**Summary.** Fire'));
      fs.unlinkSync(path.join(root,'content/drafts/articles/first.md'));
      const summary = progress(root).find(row=>row.book==='first');
      assert.equal(summary.published,0);
      assert.equal(summary.summaryOnly,1);
      assert.equal(summary.nextEnglish,'1.1');
      write('scripture-reminders/glosses/first.json','{"1.3":[]}');
      assert.throws(()=>build(root,output),/Unknown verse/);
      assert.throws(()=>writeScriptures(root,site,{includeDrafts:false}),/Unknown verse/);
    } finally { fs.rmSync(root,{recursive:true,force:true}); }
  });
});
