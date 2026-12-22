import { DOCUMENT } from '@angular/common';
import { afterNextRender, Injector, Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { LearnSanskritService } from '../../services/learn-sanskrit.service';
import { LocaleService } from '../../i18n/locale.service';
import { localizeContentLinks } from '../../i18n/content-urls';
import { SanskritLesson } from '../../models/learn-sanskrit.model';
import { AssociatedBooksComponent } from '../../components/associated-books/associated-books.component';
import { getPageBookRecommendations } from '../../utils/book-recommendations';
import { SanskritQuizComponent } from './sanskrit-quiz.component';
import { SanskritFlashcardsComponent } from './sanskrit-flashcards.component';

@Component({
  selector: 'app-learn-sanskrit',
  imports: [RouterLink, FormsModule, AssociatedBooksComponent, SanskritQuizComponent, SanskritFlashcardsComponent],
  templateUrl: './learn-sanskrit.component.html',
  styleUrls: ['./learn-sanskrit.component.css', './learn-sanskrit.cards.css', './learn-sanskrit.lesson.css', './learn-sanskrit.responsive.css'],
})
export class LearnSanskritComponent {
  readonly service = inject(LearnSanskritService);
  readonly locale = inject(LocaleService);
  private readonly route = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly title = inject(Title);
  private readonly destroy = inject(DestroyRef);
  readonly lessonId = signal('');
  readonly originalName = 'संस्कृतम् · saṃskṛtam';
  readonly heroLetter = 'अ';
  readonly heroWord = 'नमस्ते';
  readonly heroRoman = 'namaste';
  readonly stageGlyphs = ['अ', 'वाक्', 'त्रि', 'य', 'कृ', 'गम्', 'कृत', 'सम्', 'पाठ', 'विद्'];
  readonly step = signal(0);
  readonly fullLesson = signal(false);
  readonly showAnswers = signal(false);
  readonly query = signal('');
  readonly filter = signal<'all' | 'new' | 'studied'>('all');
  readonly expanded = signal<Record<string, boolean>>({});
  readonly recallModule = signal('');
  readonly notes = signal('');
  readonly storageFailed = signal(false);
  readonly studied = signal<Record<string, string>>({});
  readonly justFinished = signal(false);
  readonly lesson = computed(() => this.service.lessons().find(lesson => lesson.id === this.lessonId() && !lesson.pending));
  readonly copy = computed(() => this.service.course()?.ui ?? {});
  readonly books = computed(() => this.lesson() ? getPageBookRecommendations(null, !!this.service.course()?.draft).below : []);
  readonly proseParts = computed(() => {
    const lesson = this.lesson();
    const html = (this.fullLesson() ? lesson?.html : lesson?.exploreHtml ?? lesson?.html) ?? '';
    const offsets = this.fullLesson() ? lesson?.bookInsertionOffsets : lesson?.exploreBookInsertionOffsets ?? lesson?.bookInsertionOffsets;
    const boundaries = [0, ...(offsets ?? [html.length, html.length]), html.length];
    return boundaries.slice(1).map((end, index) => this.html(html.slice(boundaries[index], end)));
  });
  readonly currentModule = computed(() => this.service.course()?.modules.find(module => module.lessons.some(lesson => lesson.id === this.lessonId())));
  readonly currentIndex = computed(() => this.service.lessons().findIndex(lesson => lesson.id === this.lessonId()));
  readonly previous = computed(() => this.service.lessons().slice(0, this.currentIndex()).filter(lesson => !lesson.pending).at(-1));
  readonly next = computed(() => this.service.lessons().slice(this.currentIndex() + 1).find(lesson => !lesson.pending));
  readonly studiedCount = computed(() => this.service.lessons().filter(lesson => this.isStudied(lesson)).length);
  readonly availableCount = computed(() => this.service.lessons().filter(lesson => !lesson.pending).length);
  readonly progress = computed(() => Math.round(this.studiedCount() / Math.max(1, this.availableCount()) * 100));
  readonly resume = computed(() => this.service.lessons().find(lesson => !lesson.pending && !this.isStudied(lesson)) ?? this.service.lessons().find(lesson => !lesson.pending));
  readonly resumeModule = computed(() => this.service.course()?.modules.find(module => module.lessons.some(lesson => lesson.id === this.resume()?.id)));
  readonly stages = computed(() => (this.service.course()?.modules ?? []).map((module, index) => ({
    ...module, number: index + 1, glyph: this.stageGlyphs[index] ?? this.heroLetter,
    total: module.lessons.length, count: module.lessons.filter(lesson => this.isStudied(lesson)).length,
  })));
  readonly modules = computed(() => {
    const query = this.normalize(this.query());
    return this.stages().map(module => ({ ...module, lessons: module.lessons.filter(lesson => {
      const matches = !query || this.normalize(`${lesson.id} ${lesson.number} ${lesson.title} ${lesson.excerpt ?? ''} ${module.title} ${lesson.html ?? ''}`).includes(query);
      return matches && (this.filter() === 'all' || (this.filter() === 'studied' ? this.isStudied(lesson) : !this.isStudied(lesson)));
    }) })).filter(module => module.lessons.length);
  });
  readonly recallLessons = computed(() => this.stages().find(module => module.id === (this.recallModule() || this.resumeModule()?.id))?.lessons ?? []);
  readonly reviewParams = computed(() => this.service.course()?.draft ? { dev: 'true', lang: 'en' } : { lang: this.locale.language });

  constructor() {
    try {
      const value: unknown = JSON.parse(this.document.defaultView?.localStorage.getItem('ih_sanskrit_studied_v1') ?? '{}');
      if (value && typeof value === 'object' && !Array.isArray(value)) this.studied.set(value as Record<string, string>);
    } catch { this.storageFailed.set(true); }
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroy)).subscribe(params => {
      this.lessonId.set(params.get('lesson') ?? '');
      this.showAnswers.set(false);
      this.step.set(0);
      this.fullLesson.set(false);
      this.justFinished.set(false);
      this.notes.set('');
      try { this.notes.set(this.document.defaultView?.localStorage.getItem(`ih_sanskrit_notes_${this.lessonId()}`) ?? ''); }
      catch { this.storageFailed.set(true); }
    });
    effect(() => this.title.setTitle([this.lesson()?.title, this.locale.translate('Learn Sanskrit')].filter(Boolean).join(' · ')));
  }

  t(key: string): string { return this.copy()[key] ?? ''; }
  html(value?: string): string { return localizeContentLinks(value ?? '', this.locale.language, !!this.service.course()?.draft, this.locale.basePath, this.locale.offline); }
  private normalize(value: string): string { return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase().replace(/[-–—]/g, ' '); }
  isStudied(lesson: SanskritLesson): boolean { return !!lesson.sourceHash && this.studied()[lesson.id] === lesson.sourceHash; }
  isExpanded(id: string): boolean { return !!this.query().trim() || (this.expanded()[id] ?? id === this.resumeModule()?.id); }
  toggleModule(id: string): void { this.expanded.set({ ...this.expanded(), [id]: !this.isExpanded(id) }); }
  level(number: number): string { return this.t(number < 3 ? 'foundation' : number < 6 ? 'building' : number < 9 ? 'deepening' : 'independent'); }
  clearFilters(): void { this.query.set(''); this.filter.set('all'); }

  goStep(step: number): void {
    this.step.set(step);
    this.fullLesson.set(false);
    this.document.getElementById('lesson-top')?.scrollIntoView({ behavior: 'instant', block: 'start' });
    afterNextRender(() => {
      const panel = ['explore-panel', 'practice-panel', 'apply-panel'][step];
      this.document.querySelector<HTMLElement>(`.${panel} .section-heading`)?.focus({ preventScroll: true });
    }, { injector: this.injector });
  }

  toggleStudied(lesson: SanskritLesson): void {
    const saved = { ...this.studied() };
    if (this.isStudied(lesson)) { delete saved[lesson.id]; this.justFinished.set(false); }
    else if (lesson.sourceHash) { saved[lesson.id] = lesson.sourceHash; this.justFinished.set(true); }
    this.studied.set(saved);
    this.save('ih_sanskrit_studied_v1', JSON.stringify(saved));
  }
  saveNotes(value: string): void { this.notes.set(value); this.save(`ih_sanskrit_notes_${this.lessonId()}`, value); }
  private save(key: string, value: string): void {
    try { this.document.defaultView?.localStorage.setItem(key, value); }
    catch { this.storageFailed.set(true); }
  }
}
