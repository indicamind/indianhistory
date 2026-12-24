import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { scriptureBooks } from '../data/scriptures';
import { VedaId, VedicLayer } from '../data/vedas';
import { LocaleService } from '../i18n/locale.service';
import type { LanguageCode } from '../i18n/languages';
import { DevModeService } from './dev-mode.service';

export interface ScriptureVerse { id: string; number: number; sanskrit: string; transliteration: string; }
export interface ScriptureChapterSummary { book: string; number: number; title: string; displayTitle?: string; displayTitleLanguage?: LanguageCode; transliteration: string; verseCount: number; }
export interface ScriptureBook {
  slug: string; name: string; shortDescription: string; originalTitle: string;
  categories?: readonly string[];
  collection?: 'ramayana' | 'upanishads' | 'puranas';
  veda?: VedaId;
  vedicLayer?: VedicLayer;
  shakha?: string;
  shareImage?: string; imageAlt?: string; viewCount?: number;
  editionNote: string; verseCount: number; chapters: ScriptureChapterSummary[]; commentaryChapters: number[]; englishCommentaryChapters?: number[];
  sources: {label: string; author: string; url: string; license: string; licenseUrl: string}[];
}
export interface ScriptureCommentary {
  title: string; excerpt: string; introHtml: string; sourcesHtml: string;
  draft?: boolean; preview?: boolean;
  verses: {id: string; meaningHtml: string; explanationHtml: string}[];
}
export interface ScriptureChapter extends Omit<ScriptureChapterSummary,'verseCount'> {
  verses: ScriptureVerse[];
  commentary?: ScriptureCommentary;
}
@Injectable({providedIn:'root'})
export class ScripturesService {
  private readonly http = inject(HttpClient);
  private readonly locale = inject(LocaleService);
  private readonly devMode = inject(DevModeService);
  private index?: Promise<ScriptureBook[]>;
  private drafts?: Promise<Record<string, number[]>>;
  private chapters = new Map<string, Promise<ScriptureChapter>>();
  async getBooks(): Promise<ScriptureBook[]> {
    this.index ??= firstValueFrom(this.http.get<ScriptureBook[]>(this.locale.generatedAssetsBase+'scriptures.json'))
      .then(books => books.flatMap(book => {
        const metadata = scriptureBooks.find(item => item.slug===book.slug);
        return metadata ? [{...book,name:this.locale.translate(metadata.name),categories:metadata.categories,collection:metadata.collection,veda:metadata.veda,vedicLayer:metadata.vedicLayer,shakha:metadata.shakha ? this.locale.translate(metadata.shakha) : undefined,shortDescription:this.locale.translate(metadata.shortDescription),shareImage:metadata.shareImage,imageAlt:metadata.imageAlt,editionNote:this.locale.translate(book.editionNote),chapters:book.chapters.map(chapter=>{
          const english = metadata.englishChapterTitles[chapter.number - 1];
          const translated = english && this.locale.translate(english);
          // Keep the original Sanskrit where no localized heading is available.
          const localized = translated && (this.locale.language === 'en' || translated !== english);
          return {...chapter, displayTitle: localized ? translated : chapter.title,
            displayTitleLanguage: localized ? this.locale.language : 'sa' as const};
        })}] : [];
      })).catch(error => {this.index=undefined;throw error;});
    return this.index;
  }
  async getChapter(book: ScriptureBook, number: number): Promise<ScriptureChapter | undefined> {
    const summary=book.chapters.find(c=>c.number===number);
    if (!summary) return undefined;
    const key=book.slug+'/'+number;
    let request=this.chapters.get(key);
    if (!request) {
      request=firstValueFrom(this.http.get<ScriptureChapter>(this.locale.generatedAssetsBase+'scriptures/'+key+'.json'))
        .catch(error => {this.chapters.delete(key);throw error;});
      this.chapters.set(key,request);
    }
    const chapter=await request;
    let commentary: ScriptureCommentary | undefined;
    const available=this.locale.language==='en'?(book.englishCommentaryChapters??book.commentaryChapters):book.commentaryChapters;
    if (available.includes(number)) {
      const prefix=this.locale.language==='en'?'':this.locale.language+'/';
      commentary=await firstValueFrom(this.http.get<ScriptureCommentary>(this.locale.generatedAssetsBase+prefix+'scripture-commentary/'+key+'.json'));
    }
    if (this.locale.language==='en' && this.devMode.isDevMode()) {
      this.drafts ??= firstValueFrom(this.http.get<Record<string,number[]>>(this.locale.generatedAssetsBase+'scripture-drafts.json')).catch(error=>{this.drafts=undefined;throw error;});
      if ((await this.drafts)[book.slug]?.includes(number)) commentary=await firstValueFrom(this.http.get<ScriptureCommentary>(this.locale.generatedAssetsBase+'scripture-drafts/'+key+'.json'));
    }
    return {...chapter,displayTitle:summary.displayTitle,displayTitleLanguage:summary.displayTitleLanguage,commentary};
  }
}
