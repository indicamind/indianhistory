import { SanskritQuestion } from '../../models/learn-sanskrit.model';

export interface SanskritResponse { value: string; correct: boolean }
export interface SanskritAttempt { hash: string; responses: Record<string, SanskritResponse> }

export function normalizePracticeAnswer(value: string): string {
  return value.normalize('NFC').trim().toLocaleLowerCase().replace(/[‘’ʼ]/g, "'").replace(/\s+/g, ' ').replace(/[।॥.,!?]+$/g, '').trim();
}

export function checkSanskritAnswer(question: SanskritQuestion, value: string): boolean {
  return question.kind === 'choice'
    ? value === String(question.answer)
    : !!question.accepted?.some(answer => normalizePracticeAnswer(answer) === normalizePracticeAnswer(value));
}

// Restore only checked answers that still agree with the current exercise data.
export function restoreSanskritAttempt(value: unknown, hash: string, questions: SanskritQuestion[]): SanskritAttempt {
  const empty = { hash, responses: {} };
  if (!value || typeof value !== 'object' || !('hash' in value) || value.hash !== hash || !('responses' in value) || !value.responses || typeof value.responses !== 'object') return empty;
  const responses: Record<string, SanskritResponse> = {};
  for (const question of questions) {
    const stored = (value.responses as Record<string, unknown>)[question.id];
    if (!stored || typeof stored !== 'object' || !('value' in stored) || typeof stored.value !== 'string') continue;
    if (question.kind === 'choice' && !question.options?.some((_, index) => String(index) === stored.value)) continue;
    if (!stored.value.trim()) continue;
    responses[question.id] = { value: stored.value, correct: checkSanskritAnswer(question, stored.value) };
  }
  return { hash, responses };
}
