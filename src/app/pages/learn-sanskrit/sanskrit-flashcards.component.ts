import { Component, computed, effect, input, signal } from '@angular/core';
import { SanskritLesson } from '../../models/learn-sanskrit.model';

@Component({ selector: 'app-sanskrit-flashcards', templateUrl: './sanskrit-flashcards.component.html', styleUrl: './sanskrit-flashcards.component.css' })
export class SanskritFlashcardsComponent {
  readonly lessons = input.required<SanskritLesson[]>();
  readonly copy = input.required<Record<string, string>>();
  readonly cards = computed(() => this.lessons().filter(lesson => lesson.practice?.recall));
  readonly index = signal(0);
  readonly flipped = signal(false);
  readonly card = computed(() => this.cards()[this.index()]?.practice?.recall);
  constructor() { effect(() => { this.cards(); this.index.set(0); this.flipped.set(false); }); }
  t(key: string): string { return this.copy()[key] ?? ''; }
  move(direction: number): void { this.index.set((this.index() + direction + this.cards().length) % this.cards().length); this.flipped.set(false); }
}
