import { checkSanskritAnswer, normalizePracticeAnswer, restoreSanskritAttempt } from './sanskrit-practice';
import { SanskritQuestion } from '../../models/learn-sanskrit.model';

describe('Sanskrit practice answers and saved attempts', () => {
  const input: SanskritQuestion = { id: 'typed', kind: 'input', prompt: 'Transliterate', accepted: ['rāmaḥ'], explanation: 'Keep vowel length and visarga.' };
  const choice: SanskritQuestion = { id: 'choice', kind: 'choice', prompt: 'Choose', options: ['wrong', 'right'], answer: 1, explanation: 'A reason' };
  it('accepts Unicode equivalents and harmless punctuation while preserving phonemic distinctions', () => {
    expect(checkSanskritAnswer(input, '  RĀMAḤ। ')).toBeTruthy();
    expect(checkSanskritAnswer(input, 'ra\u0304mah\u0323')).toBeTruthy();
    for (const value of ['ramaḥ', 'rāma', 'rāmaṃ', 'rāmaḥ extra']) expect(checkSanskritAnswer(input, value)).toBeFalsy();
    expect(normalizePracticeAnswer('rāmo  ’sti.')).toBe("rāmo 'sti");
  });
  it('uses only explicitly accepted alternatives and exact choice indices', () => {
    expect(checkSanskritAnswer({ ...input, accepted: ['padaccheda', 'pada-cheda'] }, 'pada-cheda')).toBeTruthy();
    expect(checkSanskritAnswer(choice, '1')).toBeTruthy();
    for (const value of ['0', '01', 'right', '3']) expect(checkSanskritAnswer(choice, value)).toBeFalsy();
  });
  it('discards stale attempts and recomputes correctness instead of trusting saved scores', () => {
    const value = { hash: 'current', responses: { typed: { value: 'ramaḥ', correct: true }, choice: { value: '1', correct: false }, unknown: { value: 'x' } } };
    expect(restoreSanskritAttempt(value, 'changed', [input, choice]).responses).toEqual({});
    expect(restoreSanskritAttempt(value, 'current', [input, choice]).responses).toEqual({ typed: { value: 'ramaḥ', correct: false }, choice: { value: '1', correct: true } });
  });
  it('rejects malformed, empty, and out-of-range stored answers without crashing', () => {
    for (const value of [null, false, [], {hash:'current'}, {hash:'current',responses:null}]) expect(restoreSanskritAttempt(value, 'current', [input]).responses).toEqual({});
    expect(restoreSanskritAttempt({ hash:'current', responses:{typed:{value:42},choice:{value:'12'}} },'current',[input,choice]).responses).toEqual({});
  });
});
