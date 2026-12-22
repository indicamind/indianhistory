const fs = require('fs');
const path = require('path');
const assert = require('assert');
const matter = require('gray-matter');
const { LANGUAGES } = require('./translation-languages');
const { hash, compileLesson, translationProblems, validateCurriculum, writeLearnSanskrit } = require('./build-learn-sanskrit');

describe('Learn Sanskrit content and publication gate', () => {
  let root;
  const repo = path.resolve(__dirname, '..');
  const curriculum = { id: 'learn-sanskrit', version: 1, title: 'Learn Sanskrit', description: 'A course', modules: [
    { id: 'start', title: 'Start', outcome: 'Read a sentence', lessons: [['one', 'One'], ['two', 'Two']] },
  ] };
  function write(file, text) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
  }
  const body = '## Learn\n\nA lesson.\n\n## Worked examples\n\nAn example.\n\n## Practice\n\nA task.\n\n## Answers\n\nA reasoned answer.\n\n## Mastery check\n\nA delayed task.\n\n## Sources\n\n1. [Reference](https://example.com/reference)\n';
  function source(id) { return { file: `${id}.md`, data: { title: id, excerpt: 'Read', tags: ['Sanskrit'], learnSanskritLesson: id }, content: body }; }
  function manuscript(source, kind = 'articles', language) {
    const folder = language ? `translations/${language}/${kind}` : kind;
    write(path.join(root, 'content', folder, source.file), matter.stringify(source.content, source.data));
  }
  function localized(source) {
    const labels = ['Apprendre', 'Exemples', 'Exercices', 'Réponses', 'Vérification', 'Références'];
    let index = 0;
    return { ...source, data: { ...source.data, title: 'Une leçon', excerpt: 'Lire', sourceHash: hash(source) },
      content: source.content.replace(/^## .+$/gm, () => `## ${labels[index++]}`).replace('A lesson.', 'Une leçon.') };
  }
  function site(language) {
    // Synthetic fixtures exercise the gate, not the quality of translations.
    write(path.join(root, 'content/translations', language, 'site.json'), JSON.stringify(Object.fromEntries(
      [curriculum.title, curriculum.description, ...curriculum.modules.flatMap(module => [module.title, module.outcome])].map(value => [value, 'Traduction'])
    )));
  }
  const read = (file = 'learn-sanskrit.json') => JSON.parse(fs.readFileSync(path.join(root, 'generated', file), 'utf8'));
  beforeEach(() => {
    const folder = path.join(repo, '.codex-tmp');
    fs.mkdirSync(folder, { recursive: true });
    root = fs.mkdtempSync(path.join(folder, 'learn-sanskrit-test-'));
    write(path.join(root, 'content/data/learn-sanskrit-curriculum.json'), JSON.stringify(curriculum));
  });
  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

  it('rejects duplicate identifiers and incomplete or externally linked teaching prose', () => {
    assert.throws(() => validateCurriculum({ ...curriculum, modules: [...curriculum.modules, ...curriculum.modules] }));
    assert.throws(() => compileLesson({ ...source('one'), content: body.replace('## Answers', '## Extra') }, 'one'));
    assert.throws(() => compileLesson({ ...source('one'), content: body.replace('A lesson.', '[Leave](https://example.com)') }, 'one'));
    manuscript(source('unknown'), 'drafts/articles');
    assert.throws(() => writeLearnSanskrit(root, path.join(root, 'generated')));
  });

  it('withholds unfinished private course input from a published-only build without changing it', () => {
    manuscript(source('one'));
    const unfinished = { ...source('two'), content: 'An unfinished lesson.' };
    manuscript(unfinished, 'drafts/articles');
    assert.throws(() => writeLearnSanskrit(root, path.join(root, 'generated')));
    const result = writeLearnSanskrit(root, path.join(root, 'generated'), { includeDrafts: false });
    expect(result.approved).toBe(1);
    expect(result.released).toBeFalsy();
    expect(read()).toBeNull();
    expect(fs.existsSync(path.join(root, 'generated/learn-sanskrit-drafts.json'))).toBeFalsy();
    expect(matter.read(path.join(root, 'content/drafts/articles/two.md')).content.trim()).toBe(unfinished.content);
  });

  it('keeps a completed draft separate from partial approval and every released asset', () => {
    manuscript(source('one'));
    manuscript(source('two'), 'drafts/articles');
    const result = writeLearnSanskrit(root, path.join(root, 'generated'));
    expect(result).toEqual({ released: false, localizedReleased: false, drafted: 1, approved: 1, planned: 2 });
    expect(read()).toBeNull();
    expect(read('learn-sanskrit-drafts.json').modules[0].lessons.map(lesson => lesson.pending)).toEqual([undefined, undefined]);
    for (const language of LANGUAGES) expect(read(`${language}/learn-sanskrit.json`)).toBeNull();
  });

  it('shows planned lessons without fabricated teaching or clickable content', () => {
    manuscript(source('one'), 'drafts/articles');
    writeLearnSanskrit(root, path.join(root, 'generated'));
    const lessons = read('learn-sanskrit-drafts.json').modules[0].lessons;
    expect(lessons[1]).toEqual({ id: 'two', number: 2, title: 'Two', pending: true });
    expect(lessons[0].html).toContain('A task.');
    expect(lessons[0].html.includes('A reasoned answer.')).toBeFalsy();
    expect(lessons[0].answersHtml).toContain('A reasoned answer.');
    expect(lessons[0].afterHtml).toContain('A delayed task.');
  });

  it('releases complete approved English independently, gates every localized edition, and withdraws stale translations', () => {
    for (const id of ['one', 'two']) manuscript(source(id));
    for (const language of LANGUAGES) {
      site(language);
      manuscript(localized(source('one')), 'articles', language);
      if (language !== LANGUAGES.at(-1)) manuscript(localized(source('two')), 'articles', language);
    }
    expect(writeLearnSanskrit(root, path.join(root, 'generated')).localizedReleased).toBeFalsy();
    expect(read().draft).toBeFalsy();
    for (const language of LANGUAGES) expect(read(`${language}/learn-sanskrit.json`)).toBeNull();
    manuscript(localized(source('two')), 'articles', LANGUAGES.at(-1));
    expect(writeLearnSanskrit(root, path.join(root, 'generated')).localizedReleased).toBeTruthy();
    expect(read().draft).toBeFalsy();
    for (const language of LANGUAGES) expect(read(`${language}/learn-sanskrit.json`).modules[0].lessons[0].answersHtml).toContain('Réponses');
    const stale = localized(source('two'));
    stale.data.sourceHash = 'old';
    manuscript(stale, 'articles', LANGUAGES.at(-1));
    expect(writeLearnSanskrit(root, path.join(root, 'generated')).localizedReleased).toBeFalsy();
    expect(read().draft).toBeFalsy();
    for (const language of LANGUAGES) expect(read(`${language}/learn-sanskrit.json`)).toBeNull();
  });

  it('does not let an unapproved revision replace the published English source', () => {
    for (const id of ['one', 'two']) manuscript(source(id));
    for (const language of LANGUAGES) {
      site(language);
      for (const id of ['one', 'two']) manuscript(localized(source(id)), 'articles', language);
    }
    manuscript({ ...source('one'), content: body.replace('A lesson.', 'An unapproved rewrite.') }, 'drafts/articles');
    writeLearnSanskrit(root, path.join(root, 'generated'));
    expect(read().modules[0].lessons[0].html).toContain('A lesson.');
    expect(read('learn-sanskrit-drafts.json').modules[0].lessons[0].html).toContain('An unapproved rewrite.');
  });

  it('validates translated section structure, identifiers, and reference targets', () => {
    const original = source('one');
    const translation = localized(original);
    expect(translationProblems(original, translation)).toEqual([]);
    expect(compileLesson(translation, 'one').sourceHash).toBe(hash(original));
    expect(translationProblems(original, { ...translation, content: translation.content.replace('/reference', '/other') })).toContain('reference targets changed');
    expect(translationProblems(original, { ...translation, data: { ...translation.data, learnSanskritLesson: 'two' } })).toContain('lesson identifier changed');
    expect(translationProblems(original, { ...translation, content: translation.content.replace('## Réponses', '# Réponses') }).length).toBeGreaterThan(0);
  });
  it('gates the new course interface and practice translations without changing English review access', () => {
    const { practiceHash } = require('./learn-sanskrit-practice');
    const card = { recall: { front:'a', back:'A', note:'A reminder' }, questions:[
      {id:'one',kind:'choice',prompt:'Choose',options:['A','B'],answer:0,explanation:'A reason'},
      {id:'two',kind:'input',prompt:'Recall',accepted:['A'],explanation:'A reason'},
    ] };
    const bank = { version:1, lessons:{ one:card, two:card } };
    write(path.join(root,'content/data/learn-sanskrit-ui.json'), JSON.stringify({studio:'Studio'}));
    write(path.join(root,'content/data/learn-sanskrit-practice.json'), JSON.stringify(bank));
    for (const id of ['one','two']) manuscript(source(id));
    for (const language of LANGUAGES) {
      site(language);
      for (const id of ['one','two']) manuscript(localized(source(id)), 'articles', language);
    }
    expect(writeLearnSanskrit(root,path.join(root,'generated')).localizedReleased).toBeFalsy();
    expect(read().ui.studio).toBe('Studio');
    expect(read().modules[0].lessons[0].practice.questions.length).toBe(2);
    for (const language of LANGUAGES) {
      const siteFile=path.join(root,'content/translations',language,'site.json');
      write(siteFile,JSON.stringify({...JSON.parse(fs.readFileSync(siteFile)),Studio:'Atelier'}));
    }
    expect(writeLearnSanskrit(root,path.join(root,'generated')).localizedReleased).toBeFalsy();
    for (const language of LANGUAGES) write(path.join(root,'content/translations',language,'learn-sanskrit-practice.json'),JSON.stringify({...bank,sourceHash:practiceHash(bank)}));
    expect(writeLearnSanskrit(root,path.join(root,'generated')).localizedReleased).toBeTruthy();
    expect(read(`${LANGUAGES[0]}/learn-sanskrit.json`).ui.studio).toBe('Atelier');
    write(path.join(root,'content/translations',LANGUAGES[0],'learn-sanskrit-practice.json'),JSON.stringify({...bank,sourceHash:'stale'}));
    expect(writeLearnSanskrit(root,path.join(root,'generated')).localizedReleased).toBeFalsy();
  });

  it('does not require unfinished private exercises for an unreleased published-only course', () => {
    write(path.join(root,'content/data/learn-sanskrit-practice.json'),'{"version":1}');
    assert.throws(()=>writeLearnSanskrit(root,path.join(root,'generated')));
    expect(writeLearnSanskrit(root,path.join(root,'generated'),{includeDrafts:false}).released).toBeFalsy();
    expect(read()).toBeNull();
  });

});
