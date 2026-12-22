import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';
import { LocaleService } from '../i18n/locale.service';
import { DevModeService } from './dev-mode.service';
import { SanskritCourse } from '../models/learn-sanskrit.model';

@Injectable({ providedIn: 'root' })
export class LearnSanskritService {
  private readonly http = inject(HttpClient);
  private readonly locale = inject(LocaleService);
  private readonly dev = inject(DevModeService);
  private readonly router = inject(Router);
  readonly course = signal<SanskritCourse | null>(null);
  readonly loading = signal(true);
  readonly failed = signal(false);
  readonly lessons = computed(() => this.course()?.modules.flatMap(module => module.lessons) ?? []);
  readonly available = computed(() => this.course() !== null);
  private generation = 0;
  private draftMode?: boolean;

  constructor() {
    void this.load();
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe(() => void this.load());
  }

  async load(): Promise<void> {
    const draft = this.dev.isDevMode() && this.locale.language === 'en' && !this.locale.offline;
    if (draft === this.draftMode && !this.failed()) return;
    this.draftMode = draft;
    const generation = ++this.generation;
    this.loading.set(true);
    this.failed.set(false);
    this.course.set(null);
    const base = this.locale.generatedAssetsBase + (this.locale.language === 'en' ? '' : `${this.locale.language}/`);
    try {
      const course = await firstValueFrom(this.http.get<SanskritCourse | null>(`${base}learn-sanskrit${draft ? '-drafts' : ''}.json`));
      if (generation === this.generation) this.course.set(course);
    } catch {
      if (generation === this.generation) this.failed.set(true);
    } finally {
      if (generation === this.generation) this.loading.set(false);
    }
  }
}
