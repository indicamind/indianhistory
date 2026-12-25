const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {build,plainText} = require('../scripture-reminders/library.cjs');
const {LANGUAGES} = require('./translation-languages');

describe('Scripture Reminders', () => {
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
      write('scripture-reminders/word-meanings.json',JSON.stringify({
        sanskrit:{'चैव':['च','एव'],'च':'and','एव':'indeed'}, awadhi:{'जो':'who'}
      }));
      write('content/drafts/articles/first.md','---\nscriptureChapterFor: first\nchapter: 1\n---\nPRIVATE');
      const output = path.join(root,'scripture-reminders');
      assert.equal(build(root,output)[0].chapters[0].translated,0);
      const words = JSON.parse(fs.readFileSync(path.join(output,'words.json'),'utf8'));
      assert.deepEqual(words.sanskrit['चैव'], [
        {text:'च',roman:'ca',meaning:'and'}, {text:'एव',roman:'eva',meaning:'indeed'}
      ]);
      assert.equal(words.awadhi['जो'][0].meaning,'who');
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
    } finally { fs.rmSync(root,{recursive:true,force:true}); }
  });
});
