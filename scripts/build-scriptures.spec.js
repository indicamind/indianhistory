const fs=require('fs'),path=require('path'),matter=require('gray-matter'),assert=require('assert');
const {LANGUAGES}=require('./translation-languages');
const {toIAST}=require('./sanskrit-transliteration');
const {readBooks,writeScriptures,compileCommentary,sourceHash,translationProblems}=require('./build-scriptures');
describe('Scripture text and commentary release',()=>{
 const repo=path.resolve(__dirname,'..');let root;
 beforeEach(()=>{fs.mkdirSync(path.join(repo,'.codex-tmp'),{recursive:true});root=fs.mkdtempSync(path.join(repo,'.codex-tmp/scripture-test-'));});
 afterEach(()=>fs.rmSync(root,{recursive:true,force:true}));
 const write=(file,value)=>{fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,value)};
 function fixture(){
  write(path.join(root,'content/scriptures/bhagavad-gita.json'),JSON.stringify({slug:'bhagavad-gita',originalTitle:'भगवद्गीता',sources:[],editionNote:'A test edition',chapters:[{number:1,title:'अर्जुनविषादयोग',verses:[{number:1,text:'धर्मक्षेत्रे ॥१.१॥'}]}]}));
  const chapter=readBooks(root)[0].chapters[0];
  const source={data:{title:'An English review',excerpt:'The verse in context',scriptureChapterFor:'bhagavad-gita',chapter:1,textSourceHash:chapter.textSourceHash,tags:[]},content:'An introduction. [1]\n\n## 1.1\n\n### Meaning\n\nA field of dharma.\n\n### Explanation\n\nThe question introduces the scene and its moral setting. [1]\n\n## Sources\n\n1. [The source](https://example.com/source)\n'};
  write(path.join(root,'content/drafts/articles/chapter-one.md'),matter.stringify(source.content,source.data));
  return {chapter,source,output:path.join(root,'generated')};
 }
 it('transliterates conjuncts, vowel length, nasal sounds, avagraha and verse numerals faithfully',()=>{
  expect(toIAST('धृतराष्ट्र उवाच')).toBe('dhṛtarāṣṭra uvāca');
  expect(toIAST('ज्ञानं क्षेत्रज्ञः पितॄन्')).toBe('jñānaṃ kṣetrajñaḥ pitṝn');
  expect(toIAST('न हन्यते हन्यमाने शरीरे ॥२.२०॥')).toBe('na hanyate hanyamāne śarīre || 2.20 ||');
  expect(toIAST('मेऽच्युत')).toBe('me’cyuta');
 });
 it('preserves the complete chosen edition and derives every transliteration from its displayed text',()=>{
  const books=readBooks(repo);
  const book=books.find(b=>b.slug==='bhagavad-gita');expect(book.chapters.length).toBe(18);expect(book.chapters.reduce((n,c)=>n+c.verses.length,0)).toBe(701);expect(book.chapters[12].verses.length).toBe(35);
  const aryabhattiyam=books.find(b=>b.slug==='aryabhattiyam');expect(aryabhattiyam.chapters.length).toBe(4);expect(aryabhattiyam.chapters.reduce((n,c)=>n+c.verses.length,0)).toBe(121);
  // The Wikisource copy labels the northern offering 15 and omits the southern one.
  const closingRites=books.find(b=>b.slug==='shatapatha-brahmana').chapters[11].verses.slice(-16);
  closingRites.forEach((verse,i)=>expect(verse.transliteration).toContain(`|| 12.9.3.${i+1} ||`));
  expect(closingRites[13].sanskrit).toContain('उत्तरेऽग्नौ पशुभिः');
  expect(closingRites[14].sanskrit).toContain('दक्षिणेऽग्नौ सुराग्रहान्');
  // Sanskrit Wikisource revision 403948 encloses the quoted mantras in angle brackets.
  const gopatha=books.find(b=>b.slug==='gopatha-brahmana').chapters;
  const quotations=gopatha.flatMap(c=>c.verses.map(v=>v.sanskrit.match(/“[^”]+”/g)||[])).filter(q=>q.length);
  expect(quotations.length).toBe(53);
  expect(quotations.flat().length).toBe(245);
  expect(gopatha[0].verses[39].sanskrit).toContain('“तस्मिन्देवाः संमनसो भवन्ति”');
  expect(gopatha[1].verses[193].sanskrit).toContain('“अव द्रप्सो अंशुमतीं अतिष्ठत्”');
  for(const chapter of book.chapters)for(const verse of chapter.verses)expect(verse.transliteration).toBe(toIAST(verse.sanskrit));
  expect(book.chapters[0].verses[20].sanskrit.indexOf('अर्जुन उवाच')).toBeGreaterThan(book.chapters[0].verses[20].sanskrit.indexOf('हृषीकेशं'));
 });
 it('distinguishes approved excerpts from draft prefixes and requires an explicit boundary',()=>{
  const {chapter,source}=fixture();
  chapter.verses.push({...chapter.verses[0],number:2,id:'1.2'});
  source.data.draftThroughVerse=1;
  expect(compileCommentary(source,chapter,{draft:true}).verses.length).toBe(1);
  assert.throws(()=>compileCommentary(source,chapter),/draft verse limit/);
  assert.throws(()=>compileCommentary({...source,content:source.content.replace('## 1.1','## 1.2')},chapter,{draft:true}),/identifier/);
  delete source.data.draftThroughVerse;
  assert.throws(()=>compileCommentary(source,chapter,{draft:true}),/every verse/);
  assert.throws(()=>compileCommentary(source,chapter),/every verse/);
  source.data.publishedThroughVerse=1;
  expect(compileCommentary(source,chapter).verses.length).toBe(1);
  assert.throws(()=>compileCommentary(source,chapter,{draft:true}),/draftThroughVerse/);
  assert.throws(()=>compileCommentary({...source,content:source.content.replace('## 1.1','## 1.2')},chapter),/identifier/);
  for(const end of [0,-1,1.5,2,3,null]) {
   source.data.publishedThroughVerse=end;
   assert.throws(()=>compileCommentary(source,chapter),/boundary/);
  }
 });
 it('publishes the approved opening while a longer review draft stays private',()=>{
  const {source,output}=fixture();
  const file=path.join(root,'content/scriptures/bhagavad-gita.json');
  const book=JSON.parse(fs.readFileSync(file));
  book.chapters[0].verses.push({number:2,text:'धर्मः'},{number:3,text:'अर्जुनः'});
  write(file,JSON.stringify(book));
  source.data.textSourceHash=readBooks(root)[0].chapters[0].textSourceHash;
  const approved={...source.data,publishedThroughVerse:1};
  const longer=source.content.replace('## Sources','## 1.2\n\n### Meaning\n\nDuty.\n\n### Explanation\n\nIn review.\n\n## Sources');
  write(path.join(root,'content/articles/chapter-one.md'),matter.stringify(source.content,approved));
  write(path.join(root,'content/drafts/articles/chapter-one.md'),matter.stringify(longer,{...source.data,draftThroughVerse:2}));
  const read=file=>JSON.parse(fs.readFileSync(path.join(output,file)));
  writeScriptures(root,output);
  expect(read('scripture-commentary/bhagavad-gita/1.json').verses.length).toBe(1);
  expect(read('scripture-drafts/bhagavad-gita/1.json').verses.length).toBe(2);
  writeScriptures(root,output,{includeDrafts:false});
  expect(read('scriptures.json')[0].englishCommentaryChapters).toEqual([1]);
  expect(read('scriptures/bhagavad-gita/1.json').verses.length).toBe(3);
  expect(read('scripture-commentary/bhagavad-gita/1.json').verses.length).toBe(1);
  expect(read('scripture-drafts.json')).toEqual({});
  const translated={data:{...approved,publishedThroughVerse:2},content:longer};
  expect(translationProblems({data:approved,content:source.content},translated,readBooks(root)[0].chapters[0])).toContain('verse range changed');
 });
 it('preserves parva and adhyaya references across Mahabharata chapter batches',()=>{
  const text=JSON.parse(fs.readFileSync(path.join(repo,'content/scriptures/mahabharata.json'),'utf8'));
  expect([...new Set(text.chapters.map(c=>Number(c.reference.split('.')[0])))]).toEqual(Array.from({length:18},(_,i)=>i+1));
  expect(text.chapters.at(-1).reference).toBe('18.6');
  for (const chapter of text.chapters) {
   assert(chapter.revision && chapter.verses.length);
   for (const v of chapter.verses) assert(!/[a-zA-Z{}<>|�]/.test(v.text));
  }
  text.chapters=text.chapters.slice(0,25);
  write(path.join(root,'content/scriptures/mahabharata.json'),JSON.stringify(text));
  const output=path.join(root,'generated');
  writeScriptures(root,output);
  const summary=JSON.parse(fs.readFileSync(path.join(output,'scriptures.json')))[0];
  expect(summary.chapters[23].batch).toBe(1);
  expect(summary.chapters[24].batch).toBe(25);
  const first=JSON.parse(fs.readFileSync(path.join(output,'scriptures/mahabharata/batch-1.json')))[0];
  expect(first.verses[14].id).toBe('1.1.15');
  expect(first.verses[14].sanskrit).toContain('सौतिरुवाच');
  const approved=matter.read(path.join(repo,'content/articles/mahabharata-chapter-01.md'));
  expect(compileCommentary(approved,first).verses.length).toBe(approved.data.publishedThroughVerse ?? first.verses.length);
 });
 it('gives each repeated Samaveda chant the full reading and word meanings',()=>{
  const chapter=readBooks(repo).find(book=>book.slug==='samaveda-samhita').chapters[5];
  const english=compileCommentary(matter.read(path.join(repo,'content/articles/samaveda-samhita-chapter-06.md')),chapter);
  const words=JSON.parse(fs.readFileSync(path.join(repo,'scripture-reminders/glosses/samaveda-samhita.json')));
  // Each block repeats in the source. Reminders can open any copy in isolation.
  for(const [start,size,copies] of [[1,17,3],[52,8,4],[84,5,2]]){
   for(let n=start;n<start+size;n++){
    const first=chapter.verses[n-1].id;
    assert(words[first]?.length,first);
    for(let copy=1;copy<copies;copy++){
     const index=n-1+copy*size;
     const id=chapter.verses[index].id;
     assert.strictEqual(english.verses[index].meaningHtml,english.verses[n-1].meaningHtml,id);
     assert.deepStrictEqual(words[id],words[first],id);
    }
   }
  }
 });
 it('keeps the Samaveda Uttararcika stanzas with their English readings',()=>{
  const chapter=readBooks(repo).find(book=>book.slug==='samaveda-samhita').chapters[4];
  const english=compileCommentary(matter.read(path.join(repo,'content/articles/samaveda-samhita-chapter-05.md')),chapter);
  const start=chapter.verses.findIndex(v=>v.sanskrit.includes('उत्तरार्चिकः'));
  assert(start>=0);
  // A single reader entry can end one group and begin the next. Compare the
  // stanza numbers within each entry, ignoring the running total (651 onwards).
  for(let i=start;i<chapter.verses.length;i++){
   const {id,sanskrit}=chapter.verses[i];
   const text=sanskrit.replace(/\[[^\]]*\]/g,''); // Exclude accent tallies.
   const printed=Array.from(text.matchAll(/([।॥])\s*([०-९]{1,2})\s*\1/g),m=>Number(toIAST(m[2])));
   if(id==='5.385') assert.strictEqual(printed.pop(),4); // Bare group number.
   if(id==='5.1218') printed.splice(1,0,3); // Parenthesized stanza without its own numeral.
   // Some stanzas give both printed and sequential numbers, e.g. (1/2).
   const translated=Array.from(english.verses[i].meaningHtml.matchAll(/\((\d{1,2}(?:\/\d{1,2})?)\)/g),m=>m[1].split('/').map(Number));
   assert.strictEqual(translated.length,printed.length,'Stanza count at '+id);
   printed.forEach((n,j)=>assert(translated[j].includes(n),'Stanza '+n+' at '+id));
  }
 });
 it('keeps the Panchatantra frame, prose and five books in reading order',()=>{
  const {chapters}=readBooks(repo).find(book=>book.slug==='panchatantra');
  expect(chapters.map(c=>c.transliteration)).toEqual([
    'kathāmukham','mitrabhedaḥ','mitrasamprāptiḥ','kākolūkīyam','labdhapraṇāśam','aparīkṣitakārakam',
  ]);
  expect(chapters.map(c=>c.verses.length)).toEqual([19,801,344,445,247,275]);
  expect(chapters[0].verses.map(v=>v.sanskrit).join(' ')).toContain('विष्णुशर्मा');
  expect(chapters[4].verses.map(v=>v.sanskrit).join(' ')).toContain('रक्तमुखो');
  expect(chapters[5].verses.at(-1).sanskrit).toContain('समाप्तं चेदं पञ्चतन्त्रकं');
  for(const chapter of chapters)for(const verse of chapter.verses){
    assert(!/सम्पाद्यताम्|टिप्पणी|पञ्च_|�|[a-zA-Z]/.test(verse.sanskrit));
    expect(verse.transliteration).toBe(toIAST(verse.sanskrit));
  }
 });
 it('keeps all nineteen Raghuvamsa cantos and their verse references in sequence',()=>{
  const {chapters}=readBooks(repo).find(book=>book.slug==='raghuvamsa');
  expect(chapters.map(c=>c.verses.length)).toEqual([95,75,70,88,76,86,71,95,82,87,93,104,79,87,103,88,81,53,57]);
  expect(chapters[0].verses[0].sanskrit).toContain('वागर्थाविव');
  expect(chapters[0].verses[89].sanskrit).toContain('सायं');
  expect(chapters[3].verses[51].sanskrit).toContain('असह्यविक्रमः');
  expect(chapters[15].verses[13].sanskrit).toContain('क्रीडामयूरा');
  expect(chapters[15].verses[14].sanskrit).toContain('सोपानमार्गेषु');
  for(const chapter of chapters)for(const verse of chapter.verses){
    assert(!/ॐ|्ऽ|�|[a-zA-Zë*]/.test(verse.sanskrit));
    expect(verse.transliteration.endsWith('|| '+verse.id+' ||')).toBeTruthy();
  }
 });
 it('retains the Sanskrit words restored during the complete chapter review',()=>{
  const chapters=readBooks(repo).find(b=>b.slug==='bhagavad-gita').chapters;
  const verse=(chapter,number)=>chapters[chapter-1].verses[number-1];
  expect(verse(4,29).sanskrit).toContain('प्राणं प्राणे');
  expect(verse(15,4).sanskrit).toContain('परिमार्गितव्यं');
  expect(verse(16,20).sanskrit.startsWith('आसुरीं')).toBeTruthy();
  expect(verse(17,23).sanskrit.startsWith('ॐ तत्सदिति')).toBeTruthy();
  expect(verse(17,23).transliteration.startsWith('oṃ tatsaditi')).toBeTruthy();
  expect(verse(17,25).sanskrit).toContain('मोक्षकाङ्क्षिभिः');
  expect(verse(2,29).transliteration).toContain('śṛṇoti');
 });
 it('rejects reordered or missing verse explanations and stale Sanskrit metadata',()=>{
  const{source,chapter}=fixture();assert.throws(()=>compileCommentary({...source,content:source.content.replace('## 1.1','## 1.2')},chapter));
  assert.throws(()=>compileCommentary({...source,content:source.content.replace('### Explanation','### Extra\n\nExtra.\n\n### Explanation')},chapter));
  assert.throws(()=>compileCommentary({...source,data:{...source.data,textSourceHash:'old'}},chapter));
 });
 it('rejects changed citations and external narrative links in translated or authored explanations',()=>{
  const{source,chapter}=fixture();const local={data:{...source.data,sourceHash:sourceHash(source)},content:source.content.replace('setting. [1]','setting. [2]')};
  expect(translationProblems(source,local,chapter)).toContain('citations changed');
  assert.throws(()=>compileCommentary({...source,content:source.content.replace('A field of dharma.','[A field](https://example.com/outside)')},chapter));
 });
 it('publishes Sanskrit while keeping unapproved commentary in a separate review asset',()=>{
  const{output}=fixture();writeScriptures(root,output);const index=JSON.parse(fs.readFileSync(path.join(output,'scriptures.json')));
  expect(index[0].commentaryChapters).toEqual([]);expect(index[0].englishCommentaryChapters).toEqual([]);expect(JSON.parse(fs.readFileSync(path.join(output,'scripture-drafts/bhagavad-gita/1.json'))).draft).toBeTruthy();
  expect(fs.existsSync(path.join(output,'scripture-commentary'))).toBeFalsy();
 });
 it('builds the complete published reader without reading invalid private drafts while normal review builds remain strict',()=>{
  const{source,output}=fixture();
  write(path.join(root,'content/articles/chapter-one.md'),matter.stringify(source.content,source.data));
  const draftFile=path.join(root,'content/drafts/articles/chapter-one.md');
  const invalid=matter.stringify('An unfinished private draft.',source.data);
  write(draftFile,invalid);
  assert.throws(()=>writeScriptures(root,output));
  writeScriptures(root,output,{includeDrafts:false});
  const index=JSON.parse(fs.readFileSync(path.join(output,'scriptures.json')));
  expect(index.length).toBe(1);
  expect(index[0].englishCommentaryChapters).toEqual([1]);
  expect(JSON.parse(fs.readFileSync(path.join(output,'scripture-drafts.json')))).toEqual({});
  expect(fs.readFileSync(draftFile,'utf8')).toBe(invalid);
  expect(fs.existsSync(path.join(output,'scripture-drafts/bhagavad-gita/1.json'))).toBeFalsy();
 });
 it('preserves the last valid public library when a later review draft fails validation',()=>{
  const{source,output}=fixture();
  write(path.join(root,'content/articles/chapter-one.md'),matter.stringify(source.content,source.data));
  writeScriptures(root,output);
  const catalogue=fs.readFileSync(path.join(output,'scriptures.json'),'utf8');
  const text=fs.readFileSync(path.join(output,'scriptures/bhagavad-gita/1.json'),'utf8');
  const commentary=fs.readFileSync(path.join(output,'scripture-commentary/bhagavad-gita/1.json'),'utf8');
  write(path.join(root,'content/drafts/articles/chapter-one.md'),matter.stringify('Unfinished private review.',source.data));
  assert.throws(()=>writeScriptures(root,output));
  expect(fs.readFileSync(path.join(output,'scriptures.json'),'utf8')).toBe(catalogue);
  expect(fs.readFileSync(path.join(output,'scriptures/bhagavad-gita/1.json'),'utf8')).toBe(text);
  expect(fs.readFileSync(path.join(output,'scripture-commentary/bhagavad-gita/1.json'),'utf8')).toBe(commentary);
 });
 it('keeps unapproved revisions separate from the published English source',()=>{
  const{source,chapter,output}=fixture();
  write(path.join(root,'content/articles/chapter-one.md'),matter.stringify(source.content,source.data));
  write(path.join(root,'content/drafts/articles/chapter-one.md'),matter.stringify(source.content.replace('A field of dharma.','Unapproved revision.'),source.data));
  writeScriptures(root,output);
  const released=JSON.parse(fs.readFileSync(path.join(output,'scripture-commentary/bhagavad-gita/1.json')));
  const draft=JSON.parse(fs.readFileSync(path.join(output,'scripture-drafts/bhagavad-gita/1.json')));
  expect(released).toEqual(compileCommentary(source,chapter));expect(released.draft).toBeUndefined();
  expect(draft.draft).toBeTruthy();expect(draft.verses[0].meaningHtml).toContain('Unapproved revision');
 });
 it('publishes approved English independently, requires all 33 translations for localized release and withdraws stale localized commentary',()=>{
  const{source,output}=fixture();fs.mkdirSync(path.join(root,'content/articles'),{recursive:true});fs.renameSync(path.join(root,'content/drafts/articles/chapter-one.md'),path.join(root,'content/articles/chapter-one.md'));
  writeScriptures(root,output);
  const englishFile=path.join(output,'scripture-commentary/bhagavad-gita/1.json');
  expect(JSON.parse(fs.readFileSync(path.join(output,'scriptures.json')))[0].englishCommentaryChapters).toEqual([1]);
  expect(JSON.parse(fs.readFileSync(englishFile)).verses.length).toBe(1);
  expect(JSON.parse(fs.readFileSync(path.join(output,'scripture-drafts.json')))).toEqual({});
  // Synthetic locale fixtures exercise the gate; they are not published translations.
  const local={data:{...source.data,title:'Un chapitre',excerpt:'Une explication',sourceHash:sourceHash(source)},content:source.content.replace('An introduction.','Une introduction.').replace('A field of dharma.','Un champ de dharma.')};
  for(const lang of LANGUAGES.slice(0,-1))write(path.join(root,'content/translations',lang,'articles/chapter-one.md'),matter.stringify(local.content,local.data));
  writeScriptures(root,output);expect(JSON.parse(fs.readFileSync(path.join(output,'scriptures.json')))[0].commentaryChapters).toEqual([]);
  const last=LANGUAGES[LANGUAGES.length-1];write(path.join(root,'content/translations',last,'articles/chapter-one.md'),matter.stringify(local.content,local.data));writeScriptures(root,output);
  expect(JSON.parse(fs.readFileSync(path.join(output,'scriptures.json')))[0].commentaryChapters).toEqual([1]);expect(fs.existsSync(path.join(output,'te/scripture-commentary/bhagavad-gita/1.json'))).toBeTruthy();
  write(path.join(root,'content/translations',last,'articles/chapter-one.md'),matter.stringify(local.content,{...local.data,sourceHash:'stale'}));writeScriptures(root,output);
  expect(JSON.parse(fs.readFileSync(path.join(output,'scriptures.json')))[0].commentaryChapters).toEqual([]);expect(fs.existsSync(englishFile)).toBeTruthy();expect(fs.existsSync(path.join(output,'te/scripture-commentary/bhagavad-gita/1.json'))).toBeFalsy();
 });
});
