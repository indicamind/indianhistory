import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { scriptureBooks } from '../data/scriptures';
import { VedaId, VedicLayer } from '../data/vedas';
import { LocaleService } from '../i18n/locale.service';
import type { LanguageCode } from '../i18n/languages';
import { DevModeService } from './dev-mode.service';

export type ChapterWordMeanings = Record<string, {text: string; roman: string; meaning: string}[]>;
export interface ScriptureVerse { id: string; number: number; sanskrit: string; transliteration: string; hasWordMeanings?: boolean; }
export interface ScriptureChapterSummary { reference?: string; batch?: number; book: string; number: number; title: string; displayTitle?: string; displayTitleLanguage?: LanguageCode; transliteration: string; verseCount: number; }
export interface ScripturePart {
  number: string;
  first: ScriptureChapterSummary;
  chapters: ScriptureChapterSummary[];
}
function groupChapters(chapters: ScriptureChapterSummary[]): ScripturePart[] | undefined {
  if (!chapters[0]?.reference) return undefined;
  const parts: ScripturePart[]=[];
  for (const chapter of chapters) {
    const number=chapter.reference!.split('.')[0];
    if (parts.at(-1)?.number!==number) parts.push({number,first:chapter,chapters:[]});
    parts.at(-1)!.chapters.push(chapter);
  }
  return parts;
}
export interface ScriptureBook {
  parts?: ScripturePart[];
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
  private batches = new Map<string, Promise<ScriptureChapter[]>>();
  private chapters = new Map<string, Promise<ScriptureChapter>>();
  getWordMeanings(chapter: ScriptureChapter): Promise<ChapterWordMeanings> {
    const path = 'scripture-words/'+chapter.book+'/'+chapter.number+'.json';
    return firstValueFrom(this.http.get<ChapterWordMeanings>(this.locale.generatedAssetsBase+path));
  }
  async getBooks(): Promise<ScriptureBook[]> {
    this.index ??= firstValueFrom(this.http.get<ScriptureBook[]>(this.locale.generatedAssetsBase+'scriptures.json'))
      .then(books => books.flatMap(book => {
        const metadata = scriptureBooks.find(item => item.slug===book.slug);
        return metadata ? [{...book,parts:groupChapters(book.chapters),name:this.locale.translate(metadata.name),categories:metadata.categories,collection:metadata.collection,veda:metadata.veda,vedicLayer:metadata.vedicLayer,shakha:metadata.shakha ? this.locale.translate(metadata.shakha) : undefined,shortDescription:this.locale.translate(metadata.shortDescription),shareImage:metadata.shareImage,imageAlt:metadata.imageAlt,editionNote:this.locale.translate(book.editionNote),chapters:book.chapters.map(chapter=>{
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
      const base=this.locale.generatedAssetsBase+'scriptures/';
      if (summary.batch) {
        const batchKey=book.slug+'/batch-'+summary.batch;
        let batch=this.batches.get(batchKey);
        if (!batch) {
          batch=firstValueFrom(this.http.get<ScriptureChapter[]>(base+batchKey+'.json'))
            .catch(error=>{this.batches.delete(batchKey);throw error;});
          this.batches.set(batchKey,batch);
        }
        request=batch.then(items=>{
          const item=items.find(c=>c.number===number);
          if (!item) throw new Error('Missing scripture chapter '+key);
          return item;
        });
      } else {
        request=firstValueFrom(this.http.get<ScriptureChapter>(base+key+'.json'));
      }
      request=request.catch(error => {this.chapters.delete(key);throw error;});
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
