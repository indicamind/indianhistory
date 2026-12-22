import { HttpClient } from '@angular/common/http';
import { Injector, runInInjectionContext, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { LocaleService } from '../i18n/locale.service';
import { DevModeService } from './dev-mode.service';
import { LearnSanskritService } from './learn-sanskrit.service';

describe('Sanskrit reader draft visibility and request lifetime', () => {
  function fixture(language = 'en', dev = false, offline = false) {
    const mode = signal(dev);
    const events = new Subject<NavigationEnd>();
    const calls: string[] = [];
    const requests = new Map<string, Subject<any>>();
    const injector = Injector.create({ providers: [
      { provide: HttpClient, useValue: { get: (url: string) => {
        calls.push(url);
        const response = new Subject<any>(); requests.set(url, response); return response;
      } } },
      { provide: LocaleService, useValue: { language, offline, generatedAssetsBase: '/assets/generated/' } },
      { provide: DevModeService, useValue: { isDevMode: mode } },
      { provide: Router, useValue: { events } },
    ] });
    const reader = runInInjectionContext(injector, () => new LearnSanskritService());
    return { reader, calls, requests, mode, navigate: () => events.next(new NavigationEnd(1, '/', '/')) };
  }
  it('loads drafts only for English dev mode on the website', () => {
    expect(fixture('en', true).calls).toEqual(['/assets/generated/learn-sanskrit-drafts.json']);
    expect(fixture('en', false).calls).toEqual(['/assets/generated/learn-sanskrit.json']);
    expect(fixture('hi', true).calls).toEqual(['/assets/generated/hi/learn-sanskrit.json']);
    expect(fixture('en', true, true).calls).toEqual(['/assets/generated/learn-sanskrit.json']);
  });
  it('does not revive a draft response after leaving dev mode and avoids redundant lesson requests', async () => {
    const { reader, calls, requests, mode, navigate } = fixture('en', true);
    const draft = requests.get(calls[0])!;
    mode.set(false); navigate();
    draft.next({ title: 'Unapproved draft' });
    await Promise.resolve();
    expect(reader.course()).toBeNull();
    const published = { title: 'Approved', modules: [] };
    requests.get(calls[1])!.next(published);
    await Promise.resolve();
    expect(reader.course()).toEqual(published);
    navigate();
    expect(calls.length).toBe(2);
  });
});
