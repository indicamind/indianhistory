const assert = require('assert');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const practiceHash = value => crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
function validatePractice(bank, ids) {
  assert(bank?.version === 1 && bank.lessons && typeof bank.lessons === 'object', 'Invalid Sanskrit practice bank');
  assert.deepStrictEqual(Object.keys(bank.lessons).sort(), [...ids].sort(), 'Sanskrit practice must cover exactly the curriculum');
  const text = value => typeof value === 'string' && value.trim() && !/[<>]|https?:\/\//i.test(value);
  for (const [id, lesson] of Object.entries(bank.lessons)) {
    assert(['front', 'back', 'note'].every(key => text(lesson.recall?.[key])), `Incomplete recall card: ${id}`);
    assert(Array.isArray(lesson.questions) && lesson.questions.length >= 2, `Insufficient practice: ${id}`);
    const seen = new Set();
    for (const q of lesson.questions) {
      assert(text(q.id) && !seen.has(q.id) && text(q.prompt) && text(q.explanation), `Invalid question: ${id}`);
      seen.add(q.id);
      assert(q.cue === undefined || text(q.cue), `Invalid cue: ${id}`);
      if (q.kind === 'choice') assert(Array.isArray(q.options) && q.options.length >= 2 && q.options.every(text) && new Set(q.options).size === q.options.length && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `Invalid choices: ${id}`);
      else assert(q.kind === 'input' && Array.isArray(q.accepted) && q.accepted.length && q.accepted.every(text), `Invalid typed answer: ${id}`);
    }
  }
  return bank;
}
function readPractice(root, ids, language) {
  const file = path.join(root, language ? `content/translations/${language}/learn-sanskrit-practice.json` : 'content/data/learn-sanskrit-practice.json');
  if (!fs.existsSync(file)) return undefined;
  return validatePractice(JSON.parse(fs.readFileSync(file, 'utf8')), ids);
}
module.exports = { practiceHash, validatePractice, readPractice };
