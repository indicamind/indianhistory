import { DOCUMENT } from '@angular/common';
import { afterNextRender, Injector, Component, ElementRef, ViewChild, computed, effect, inject, input, output, signal } from '@angular/core';
import { SanskritLesson } from '../../models/learn-sanskrit.model';
import { SanskritResponse, checkSanskritAnswer, restoreSanskritAttempt } from './sanskrit-practice';

@Component({
  selector: 'app-sanskrit-quiz',
  templateUrl: './sanskrit-quiz.component.html',
  styleUrl: './sanskrit-quiz.component.css',
})
export class SanskritQuizComponent {
  readonly lesson = input.required<SanskritLesson>();
  readonly copy = input.required<Record<string, string>>();
  readonly finished = output<void>();
  readonly storageError = output<void>();
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  @ViewChild('answerInput') private answerInput?: ElementRef<HTMLInputElement>;
  readonly index = signal(0);
  readonly value = signal('');
  readonly responses = signal<Record<string, SanskritResponse | undefined>>({});
  readonly done = signal(false);
  readonly lettersOpen = signal(false);
  readonly letters = ['ā', 'ī', 'ū', 'ṛ', 'ṝ', 'ḷ', 'ṅ', 'ñ', 'ṭ', 'ḍ', 'ṇ', 'ś', 'ṣ', 'ṃ', 'ḥ'];
  readonly questions = computed(() => this.lesson().practice?.questions ?? []);
  readonly question = computed(() => this.questions()[this.index()]);
  readonly response = computed(() => this.responses()[this.question()?.id]);
  readonly score = computed(() => this.questions().filter(question => this.responses()[question.id]?.correct).length);

  constructor() {
    effect(() => {
      const lesson = this.lesson();
      const questions = lesson.practice?.questions ?? [];
      const hash = `${lesson.sourceHash}:${lesson.practiceHash}`;
      let value: unknown;
      try { value = JSON.parse(this.document.defaultView?.localStorage.getItem(`ih_sanskrit_practice_${lesson.id}`) ?? 'null'); }
      catch { this.storageError.emit(); }
      const restored = restoreSanskritAttempt(value, hash, questions);
      const next = questions.findIndex(question => !restored.responses[question.id]);
      this.responses.set(restored.responses);
      this.index.set(next < 0 ? 0 : next);
      this.value.set(restored.responses[questions[next < 0 ? 0 : next]?.id]?.value ?? '');
      this.done.set(questions.length > 0 && next < 0);
      this.lettersOpen.set(false);
    });
  }

  t(key: string): string { return this.copy()[key] ?? ''; }

  check(): void {
    const question = this.question(), value = this.value().trim();
    if (!question || !value || this.response()) return;
    if (question.kind === 'choice' && !question.options?.some((_, index) => String(index) === value)) return;
    this.responses.set({ ...this.responses(), [question.id]: { value, correct: checkSanskritAnswer(question, value) } });
    this.save();
  }

  retry(): void {
    const responses = { ...this.responses() };
    delete responses[this.question().id];
    this.responses.set(responses);
    this.value.set('');
    this.save();
  }

  selectQuestion(index: number): void {
    this.index.set(index);
    this.value.set(this.responses()[this.questions()[index].id]?.value ?? '');
    this.done.set(false);
    this.lettersOpen.set(false);
    this.focusQuestion();
  }

  next(): void {
    if (this.index() + 1 === this.questions().length) { this.done.set(true); this.focusQuestion('practice-result'); }
    else this.selectQuestion(this.index() + 1);
  }

  restart(): void {
    this.responses.set({});
    this.selectQuestion(0);
    this.save();
  }

  insert(letter: string): void {
    const input = this.answerInput?.nativeElement;
    if (!input || this.response()) return;
    const start = input.selectionStart ?? this.value().length;
    const end = input.selectionEnd ?? start;
    input.setRangeText(letter, start, end, 'end');
    this.value.set(input.value);
    input.focus();
  }

  private focusQuestion(id = `question-${this.lesson().id}`): void {
    afterNextRender(() => this.document.getElementById(id)?.focus({ preventScroll: true }), { injector: this.injector });
  }

  private save(): void {
    const lesson = this.lesson();
    try {
      this.document.defaultView?.localStorage.setItem(`ih_sanskrit_practice_${lesson.id}`, JSON.stringify({
        hash: `${lesson.sourceHash}:${lesson.practiceHash}`, responses: this.responses(),
      }));
    } catch { this.storageError.emit(); }
  }
}
