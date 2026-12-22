const assert = require('assert');
const fs = require('fs');
const path = require('path');
const {validatePractice, practiceHash} = require('./learn-sanskrit-practice');
const {compileLesson} = require('./build-learn-sanskrit');
const matter = require('gray-matter');
describe('Sanskrit Studio practice content', () => {
  const repo=path.resolve(__dirname,'..');
  const curriculum=JSON.parse(fs.readFileSync(path.join(repo,'content/data/learn-sanskrit-curriculum.json')));
  const bank=JSON.parse(fs.readFileSync(path.join(repo,'content/data/learn-sanskrit-practice.json')));
  const ids=curriculum.modules.flatMap(m=>m.lessons.map(([id])=>id));
  it('provides a recall card and two validated checks for every real lesson', () => {
    validatePractice(bank,ids);
    expect(Object.keys(bank.lessons).length).toBe(80);
    expect(Object.values(bank.lessons).reduce((n,l)=>n+l.questions.length,0)).toBe(160);
  });
  it('rejects missing lessons, impossible answer indices, duplicate choices, and embedded HTML', () => {
    for (const mutate of [b=>delete b.lessons[ids[0]],b=>b.lessons[ids[0]].questions[0].answer=99,b=>b.lessons[ids[0]].questions[0].options=['same','same'],b=>b.lessons[ids[0]].recall.back='<script>bad</script>']) {
      const copy=JSON.parse(JSON.stringify(bank)); mutate(copy); assert.throws(()=>validatePractice(copy,ids));
    }
  });
  it('changes the practice hash when an answer or explanation changes', () => {
    const lesson=bank.lessons[ids[0]];
    expect(practiceHash(lesson)===practiceHash({...lesson,recall:{...lesson.recall,note:'Changed'}})).toBeFalsy();
  });
  it('separates guided teaching, open tasks, mastery, and final sources without losing reference content', () => {
    for(const id of ids){
      const source=matter.read(path.join(repo,`content/articles/learn-sanskrit-${id}.md`));
      const lesson=compileLesson(source,id);
      expect(lesson.draft).toBeFalsy();
      expect(lesson.exploreHtml.includes('<h2>Practice</h2>')).toBeFalsy();
      expect(lesson.practiceHtml.length>100).toBeTruthy();
      expect(lesson.masteryHtml.length>100).toBeTruthy();
      expect(lesson.sourcesHtml.includes('href=')).toBeTruthy();
      expect(lesson.readingMinutes>=2).toBeTruthy();
      expect(lesson.exploreBookInsertionOffsets.length).toBe(2);
    }
  });
});
