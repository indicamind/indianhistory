import { Component, DestroyRef, HostListener, computed, inject, signal, viewChild } from '@angular/core';
import { DOCUMENT, ViewportScroller } from '@angular/common';
import { ActivatedRoute, NavigationStart, Router, RouterLink, Scroll } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { LocaleService } from '../../i18n/locale.service';
import { DevModeService } from '../../services/dev-mode.service';
import { ScriptureBook, ScriptureChapter, ScripturesService } from '../../services/scriptures.service';
import { ScriptureProgressService } from '../../services/scripture-progress.service';
import { PageViewService } from '../../services/page-view.service';
import { ScriptureControlsComponent } from '../../components/scripture-controls/scripture-controls.component';
import { ScriptureSearchComponent } from '../../components/scripture-search/scripture-search.component';
import { ScriptureVerseHit } from '../../services/scripture-search.service';
import { AssociatedBooksComponent } from '../../components/associated-books/associated-books.component';
import { WebpPipe } from '../../pipes/webp.pipe';
import { WebpFallbackDirective } from '../../directives/webp-fallback.directive';
import { RecommendedBook } from '../../models/book.model';
import { SCRIPTURE_BOOK_VERSE_INTERVAL, gitaBooks, gitaBooksForSlot, scriptureBookPool } from '../../data/scripture-books';
import { VEDA_HUBS, VEDIC_LAYERS, VEDIC_LAYER_PLURALS, VedaHub, VedaId, VedicLayer } from '../../data/vedas';
@Component({selector:'app-scriptures',imports:[RouterLink,ScriptureControlsComponent,ScriptureSearchComponent,AssociatedBooksComponent,WebpPipe,WebpFallbackDirective],templateUrl:'./scriptures.component.html',styleUrl:'./scriptures.component.css'})
export class ScripturesComponent {
  readonly gitaBooks=gitaBooks;
  readonly locale=inject(LocaleService);
  readonly devMode=inject(DevModeService);
  private readonly service=inject(ScripturesService);
  private readonly progress=inject(ScriptureProgressService);
  private readonly pageViews=inject(PageViewService);
  private lastCountedSlug: string|null=null;
  private readonly route=inject(ActivatedRoute);
  private readonly router=inject(Router);
  private readonly viewport=inject(ViewportScroller);
  private readonly document=inject(DOCUMENT);
  private readonly destroy=inject(DestroyRef);
  readonly textDirection=this.document.documentElement.dir || 'ltr';
  readonly books=signal<ScriptureBook[]>([]);
  readonly progressFilter=signal<'all'|'started'|'not-started'|'completed'>('all');
  readonly vedaHubs=VEDA_HUBS;
  readonly vedasOverview=signal(false);
  readonly ramayanaOverview=signal(false);
  readonly upanishadsOverview=signal(false);
  readonly puranasOverview=signal(false);
  readonly vedaHub=signal<VedaHub|null>(null);
  readonly categoryFilter=signal<string>('all');
  readonly availableCategories=computed(()=>{
    const order=['Religious / Spiritual','Vedas','Mathematics','Astronomy'];
    const found=[...new Set(this.books().flatMap(b=>b.categories??[]))];
    return [...order.filter(c=>found.includes(c)),...found.filter(c=>!order.includes(c))];
  });
  readonly nonVedicBooks=computed(()=>this.books().filter(b=>!b.veda && !b.collection));
  readonly filteredBooks=computed(()=>{
    const filter=this.progressFilter();
    const cat=this.categoryFilter();
    return this.nonVedicBooks().filter(b=>{
      if(filter!=='all' && this.readingStatus(b)!==filter)return false;
      if(cat!=='all' && !(b.categories??[]).includes(cat))return false;
      return true;
    });
  });
  readonly filteredVedaHubs=computed(()=>{
    const filter=this.progressFilter();
    return this.vedaHubs.filter(hub=>{
      const hubBooks=this.booksForVeda(hub.id);
      if(!hubBooks.length)return false;
      if(filter==='all')return true;
      return hubBooks.some(b=>this.readingStatus(b)===filter);
    });
  });
  readonly allRamayanaBooks=computed(()=>this.books().filter(b=>b.collection==='ramayana'));
  readonly filteredRamayanaBooks=computed(()=>{
    const filter=this.progressFilter();
    return this.allRamayanaBooks().filter(b=>filter==='all' || this.readingStatus(b)===filter);
  });
  readonly ramayanaProgress=computed(()=>this.aggregateProgress(this.allRamayanaBooks()));
  readonly allUpanishadBooks=computed(()=>this.books().filter(b=>b.collection==='upanishads' || b.vedicLayer==='Upaniṣad'));
  readonly filteredUpanishadBooks=computed(()=>{
    const filter=this.progressFilter();
    return this.allUpanishadBooks().filter(b=>filter==='all' || this.readingStatus(b)===filter);
  });
  readonly upanishadsProgress=computed(()=>this.aggregateProgress(this.allUpanishadBooks()));
  readonly allPuranaBooks=computed(()=>this.books().filter(b=>b.collection==='puranas'));
  readonly filteredPuranaBooks=computed(()=>{
    const filter=this.progressFilter();
    return this.allPuranaBooks().filter(b=>filter==='all' || this.readingStatus(b)===filter);
  });
  readonly puranasProgress=computed(()=>this.aggregateProgress(this.allPuranaBooks()));
  readonly groupedBooks=computed(()=>{
    const cat=this.categoryFilter();
    const filtered=this.filteredBooks();
    const hasVedas=this.filteredVedaHubs().length>0;
    const hasRamayana=this.filteredRamayanaBooks().length>0;
    const hasUpanishads=this.filteredUpanishadBooks().length>0;
    const hasPuranas=this.filteredPuranaBooks().length>0;
    const categories=cat==='all' ? this.availableCategories() : [cat];
    return categories
      .filter(category=>category!=='Vedas' && category!=='Upavedas' && category!=='Vedangas')
      .map(category=>({
        category,
        includeVedas:category==='Religious / Spiritual' && hasVedas,
        includeRamayana:category==='Religious / Spiritual' && hasRamayana,
        includeUpanishads:category==='Religious / Spiritual' && hasUpanishads,
        includePuranas:category==='Religious / Spiritual' && hasPuranas,
        books:filtered.filter(b=>(b.categories??[]).includes(category)),
      }))
      .filter(group=>group.books.length>0 || group.includeVedas || group.includeRamayana || group.includeUpanishads || group.includePuranas);
  });
  readonly allVedicBooks=computed(()=>this.books().filter(b=>!!b.veda));
  readonly vedasOverallProgress=computed(()=>this.aggregateProgress(this.allVedicBooks()));
  readonly vedaLayerGroups=computed(()=>{
    const hub=this.vedaHub();
    if(!hub)return [];
    const filter=this.progressFilter();
    const hubBooks=this.booksForVeda(hub.id).filter(b=>filter==='all' || this.readingStatus(b)===filter);
    return VEDIC_LAYERS
      .map((layer: VedicLayer)=>({
        layer,
        label: VEDIC_LAYER_PLURALS[layer],
        books: hubBooks.filter(b=>b.vedicLayer===layer),
      }))
      .filter(g=>g.books.length>0);
  });
  readonly book=signal<ScriptureBook|null>(null);
  readonly chapter=signal<ScriptureChapter|null>(null);
  readonly chapterBooks=computed(()=>gitaBooksForSlot((this.chapter()?.number??1)-1));
  readonly commentary=computed(()=>{
    const text=this.chapter()?.commentary;
    return text && (text.draft || text.preview) && (!this.devMode.isDevMode() || this.locale.offline || this.locale.language!=='en') ? undefined : text;
  });
  readonly loading=signal(true);
  readonly failed=signal(false);
  readonly notFound=signal(false);
  readonly activeVerse=signal(1);
  readonly activeBookVerse=signal<number|null>(null);
  readonly autoPlaying=signal(false);
  readonly autoPlayTotalSeconds=15;
  readonly autoPlayRemaining=signal(15);
  readonly autoPlayCircumference=150.8;
  private autoPlayTimer: ReturnType<typeof setInterval>|null=null;
  readonly search=viewChild(ScriptureSearchComponent);
  readonly searchQuery=signal('');
  private readonly verseFilter=signal<Set<string>|null>(null);
  readonly visibleVerses=computed(()=>this.chapter()?.verses.filter(verse=>!this.verseFilter() || this.verseFilter()!.has(verse.id))??[]);
  private generation=0;
  private fragment: string|null=null;
  private scrollFrame: number|null=null;
  private swipe: {id:number;x:number;y:number;time:number;verse:number}|null=null;
  private focusAnchor: string|null=null;
  private initialLoad=true;
  private readonly randomBookSeed=Math.floor(Math.random()*1_000_000);
  private readonly verseBookCache=new Map<string,RecommendedBook[]>();
  private readonly shuffledPools=new Map<string,RecommendedBook[]>();
  private restoring=false;
  private restoringHistory=false;
  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroy)).subscribe(params=>void this.load(params.get('slug'),params.get('chapter'),params.get('veda'),Boolean(this.route.snapshot?.data?.['vedasOverview']),Boolean(this.route.snapshot?.data?.['ramayanaOverview']),Boolean(this.route.snapshot?.data?.['upanishadsOverview']),Boolean(this.route.snapshot?.data?.['puranasOverview'])));
    this.route.fragment.pipe(takeUntilDestroyed(this.destroy)).subscribe(fragment=>{this.fragment=fragment;this.scrollToFragment();});
    this.router.events.pipe(takeUntilDestroyed(this.destroy)).subscribe(event=>{
      if(event instanceof NavigationStart)this.restoringHistory=event.navigationTrigger!=='imperative';
      else if(event instanceof Scroll && event.anchor===this.fragment)this.scrollToFragment();
    });
    this.destroy.onDestroy(()=>{
      this.generation++;
      this.clearAutoPlayTimer();
      if(this.scrollFrame!==null)this.document.defaultView?.cancelAnimationFrame(this.scrollFrame);
    });
  }
  private async load(slug: string|null, chapterValue: string|null, vedaValue: string|null=null, vedasOverview=false, ramayanaOverview=false, upanishadsOverview=false, puranasOverview=false): Promise<void> {
    const version=++this.generation;
    const firstLoad=this.initialLoad;
    this.initialLoad=false;
    const navigation=this.document.defaultView?.performance?.getEntriesByType('navigation')[0] as PerformanceNavigationTiming|undefined;
    const reloading=firstLoad && !this.router.navigated && navigation?.type==='reload';
    this.restoring=false;
    this.clearAutoPlayTimer();
    if(!chapterValue)this.autoPlaying.set(false);
    this.loading.set(true);this.failed.set(false);this.notFound.set(false);this.chapter.set(null);this.book.set(null);this.vedaHub.set(null);this.vedasOverview.set(false);this.ramayanaOverview.set(false);this.upanishadsOverview.set(false);this.puranasOverview.set(false);this.activeVerse.set(1);this.swipe=null;this.focusAnchor=null;this.setMatches(null);
    try {
      const books=await this.service.getBooks();if(version!==this.generation)return;this.books.set(books);
      if(vedasOverview){
        this.vedasOverview.set(true);
        return;
      }
      if(ramayanaOverview){
        this.ramayanaOverview.set(true);
        return;
      }
      if(upanishadsOverview){
        this.upanishadsOverview.set(true);
        return;
      }
      if(puranasOverview){
        this.puranasOverview.set(true);
        return;
      }
      if(vedaValue){
        const hub=this.vedaHubs.find(v=>v.id===vedaValue)??null;
        if(!hub){this.notFound.set(true);return;}
        this.vedaHub.set(hub);
        return;
      }
      if(slug){const book=books.find(b=>b.slug===slug);if(!book){this.notFound.set(true);return;}this.book.set(book);
        if(book.slug!==this.lastCountedSlug){this.lastCountedSlug=book.slug;this.pageViews.record(book.slug);}
        const saved=this.progress.read(book);
        if(!chapterValue && saved){
          await this.router.navigate(['/scriptures',book.slug,saved.chapter],{fragment:this.anchor(`${saved.chapter}.${saved.verse}`),queryParamsHandling:'merge',replaceUrl:true});
          return;
        }
        if(chapterValue){const number=/^[1-9]\d*$/.test(chapterValue)?Number(chapterValue):0;const chapter=await this.service.getChapter(book,number);if(version!==this.generation)return;if(!chapter)this.notFound.set(true);else {
          this.chapter.set(chapter);
          if(saved?.chapter===number && firstLoad && (reloading || !this.fragment)){
            this.restoring=true;
            this.fragment=this.anchor(`${number}.${saved.verse}`);
            await this.router.navigate([],{relativeTo:this.route,fragment:this.fragment,queryParamsHandling:'preserve',replaceUrl:true});
          }
        }}
      }
    } catch {if(version===this.generation)this.failed.set(true);}
    finally {if(version===this.generation){this.loading.set(false);this.scrollToFragment();if(this.autoPlaying() && this.chapter())this.scheduleNextAutoPlay();}}
  }
  chapterFragment(number: number|undefined): string|undefined { return number===1?undefined:'reading-controls'; }
  selectChapter(value: string): void { if(this.book())void this.router.navigate(['/scriptures',this.book()!.slug,value],{fragment:this.chapterFragment(Number(value)),queryParams:{lang:this.locale.language},queryParamsHandling:'merge'}); }
  setMatches(result: {query:string;hits:ScriptureVerseHit[]}|null): void {
    this.searchQuery.set(result?.query??'');
    this.verseFilter.set(result?new Set(result.hits.filter(hit=>hit.chapter===this.chapter()?.number).map(hit=>hit.id)):null);
  }
  selectVerse(number: number): void {this.search()?.clear();this.setMatches(null);this.navigateVerse(number);}
  openHit(hit: ScriptureVerseHit): void {
    this.setMatches(null);
    // The result's RouterLink owns navigation; keep focus and same-URL jumps working.
    if(hit.chapter===this.chapter()?.number){
      this.focusAnchor=this.anchor(hit.id);
      if(this.fragment===this.focusAnchor)this.scrollToFragment();
    }
  }
  adjacentVerse(number: number,direction: number): number|undefined {
    const verses=this.visibleVerses(),index=verses.findIndex(verse=>verse.number===number);
    return verses[index+direction]?.number;
  }
  adjacentChapter(direction: number): number|undefined {
    const chapters=this.book()?.chapters??[],index=chapters.findIndex(chapter=>chapter.number===this.chapter()?.number);
    return index<0?undefined:chapters[(index+direction+chapters.length)%chapters.length]?.number;
  }
  adjacentDestination(number: number,direction: number): {chapter:number;verse:number}|undefined {
    const chapter=this.chapter();if(!chapter)return undefined;
    const next=this.adjacentVerse(number,direction);
    if(next!==undefined)return {chapter:chapter.number,verse:next};
    const verses=this.visibleVerses();
    if(this.verseFilter()){
      if(verses.length<2)return undefined;
      return {chapter:chapter.number,verse:(direction>0?verses[0]:verses.at(-1)!).number};
    }
    const nextChapter=this.book()?.chapters.find(item=>item.number===this.adjacentChapter(direction));
    return nextChapter?{chapter:nextChapter.number,verse:direction>0?1:nextChapter.verseCount}:undefined;
  }
  navigateAdjacent(number: number,direction: number): void {
    const activeBook=this.activeBookVerse();
    if(direction>0 && activeBook!==number && this.showBookAfterVerse(number)){
      this.focusBookStop(number);
      return;
    }
    if(direction<0 && activeBook===number){
      this.activeBookVerse.set(null);
      this.navigateVerse(number);
      return;
    }
    if(direction<0 && activeBook===null){
      const prev=this.adjacentVerse(number,-1);
      if(prev!==undefined && this.showBookAfterVerse(prev)){
        this.focusBookStop(prev);
        return;
      }
    }
    this.activeBookVerse.set(null);
    const next=this.adjacentDestination(number,direction);if(!next)return;
    if(next.chapter===this.chapter()?.number)this.navigateVerse(next.verse);
    else if(this.book())void this.router.navigate(['/scriptures',this.book()!.slug,next.chapter],{
      fragment:this.anchor(`${next.chapter}.${next.verse}`),queryParamsHandling:'preserve',replaceUrl:true,
    });
  }
  autoPlayDashOffset(): number {
    return this.autoPlayCircumference*(this.autoPlayRemaining()/this.autoPlayTotalSeconds);
  }
  toggleAutoPlay(): void {
    if(this.autoPlaying())this.stopAutoPlay();
    else {
      if(this.activeBookVerse()!==null)return;
      this.autoPlaying.set(true);
      this.autoPlayRemaining.set(this.autoPlayTotalSeconds);
      this.scheduleNextAutoPlay();
    }
  }
  stopAutoPlay(): void {
    this.autoPlaying.set(false);
    this.autoPlayRemaining.set(this.autoPlayTotalSeconds);
    this.clearAutoPlayTimer();
  }
  private clearAutoPlayTimer(): void {
    if(this.autoPlayTimer!==null){
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer=null;
    }
  }
  private scheduleNextAutoPlay(): void {
    this.clearAutoPlayTimer();
    if(!this.autoPlaying() || !this.chapter())return;
    this.autoPlayRemaining.set(this.autoPlayTotalSeconds);
    this.autoPlayTimer=setInterval(()=>this.tickAutoPlay(),1000);
  }
  tickAutoPlay(): void {
    if(!this.autoPlaying() || !this.chapter()){
      this.clearAutoPlayTimer();
      return;
    }
    const next=this.autoPlayRemaining()-1;
    if(next>0){
      this.autoPlayRemaining.set(next);
      return;
    }
    this.advanceAutoPlay();
  }
  advanceAutoPlay(): void {
    if(!this.autoPlaying() || !this.chapter())return;
    if(this.activeBookVerse()!==null){
      this.stopAutoPlay();
      return;
    }
    const verse=this.activeVerse();
    if(this.showBookAfterVerse(verse)){
      this.navigateAdjacent(verse,1);
      this.stopAutoPlay();
      return;
    }
    const next=this.adjacentDestination(verse,1);
    if(!next){
      this.stopAutoPlay();
      return;
    }
    this.navigateAdjacent(verse,1);
    if(next.chapter===this.chapter()?.number)this.autoPlayRemaining.set(this.autoPlayTotalSeconds);
    else this.clearAutoPlayTimer();
  }
  bookAnchor(verseNumber: number): string {
    return `scripture-book-${verseNumber}`;
  }
  private focusBookStop(verseNumber: number): void {
    this.stopAutoPlay();
    this.activeBookVerse.set(verseNumber);
    this.activeVerse.set(verseNumber);
    const id=this.bookAnchor(verseNumber);
    setTimeout(()=>{
      const el=this.document.getElementById(id);
      if(el){
        el.focus({preventScroll:true});
        el.scrollIntoView({behavior:'instant',block:'start'});
      }
    },0);
  }
  navigateVerse(number: number): void {
    const verse=this.chapter()?.verses.find(v=>v.number===number);
    if(!verse)return;
    this.activeBookVerse.set(null);
    const anchor=this.anchor(verse.id);
    this.activeVerse.set(number);
    this.rememberVerse(number);
    if(this.autoPlaying())this.autoPlayRemaining.set(this.autoPlayTotalSeconds);
    this.focusAnchor=anchor;
    if(this.fragment===anchor)this.scrollToFragment();
    else void this.router.navigate([],{relativeTo:this.route,fragment:anchor,queryParamsHandling:'preserve',replaceUrl:true});
  }
  @HostListener('window:keydown', ['$event'])
  navigateByKeyboard(event: KeyboardEvent): void {
    if(this.loading() || !this.chapter() || event.defaultPrevented || event.isComposing || event.repeat
      || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
      || !['ArrowLeft','ArrowRight'].includes(event.key))return;
    const target=event.target as HTMLElement|null;
    if(target?.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"],[role="slider"],[role="combobox"]'))return;
    if(target?.closest('a,button,summary,[role="button"]') && !target.closest('.verse,.scripture-book-stop'))return;
    if(this.document.querySelector('dialog[open],[aria-modal="true"],[role="menu"]'))return;
    const direction=event.key==='ArrowRight'?1:-1;
    const current=this.activeBookVerse()??this.activeVerse();
    if(this.activeBookVerse()===null && !this.adjacentDestination(current,direction) && !(direction>0 && this.showBookAfterVerse(current)))return;
    event.preventDefault();
    this.navigateAdjacent(current,direction);
  }
  startSwipe(event: PointerEvent,verse: number): void {
    this.swipe=null;
    if(!event.isPrimary || !['touch','pen'].includes(event.pointerType))return;
    const target=event.target as Element|null;
    if(target?.closest('a,button,input,select,summary'))return;
    this.swipe={id:event.pointerId,x:event.clientX,y:event.clientY,time:event.timeStamp,verse};
  }
  endSwipe(event: PointerEvent): void {
    const swipe=this.swipe;this.swipe=null;
    if(!swipe || swipe.id!==event.pointerId)return;
    const dx=event.clientX-swipe.x,dy=event.clientY-swipe.y;
    if(Math.abs(dx)<70 || Math.abs(dy)>Math.abs(dx)*.55 || event.timeStamp-swipe.time>800 || this.document.getSelection()?.toString())return;
    this.navigateAdjacent(swipe.verse,dx<0?1:-1);
  }
  cancelSwipe(): void {this.swipe=null;}
  @HostListener('window:scroll')
  trackReading(): void {
    const win=this.document.defaultView;
    if(!win || !this.chapter() || this.scrollFrame!==null)return;
    this.scrollFrame=win.requestAnimationFrame(()=>{
      this.scrollFrame=null;
      const boundary=(this.document.querySelector('.reader-controls')?.getBoundingClientRect().bottom??100)+48;
      let number: number|undefined;
      for(const verse of this.visibleVerses()){
        const card=this.document.getElementById(this.anchor(verse.id));
        if(!card || card.getBoundingClientRect().top>boundary)break;
        number=verse.number;
      }
      // Short final verses cannot always reach the top before the page ends.
      const last=this.visibleVerses().at(-1);
      if(last && win.scrollY+win.innerHeight>=this.document.documentElement.scrollHeight-2){
        const card=this.document.getElementById(this.anchor(last.id));
        if(card && card.getBoundingClientRect().top<win.innerHeight)number=last.number;
      }
      if(number!==undefined){
        this.activeVerse.set(number);
        this.rememberVerse(number);
      }
    });
  }
  anchor(id: string): string { return 'verse-'+id.replace('.','-'); }
  private formatPercent(completed: number, total: number): { percent: number; percentLabel: string } {
    if (completed <= 0 || total <= 0) return { percent: 0, percentLabel: '0' };
    const raw = (completed / total) * 100;
    if (raw < 0.1) return { percent: 1, percentLabel: '<0.1' };
    if (raw < 1) return { percent: 1, percentLabel: raw.toFixed(1) };
    const rounded = Math.min(100, Math.round(raw));
    return { percent: rounded, percentLabel: String(rounded) };
  }
  savedProgress(book: ScriptureBook): { chapter: number; verse: number; completedVerses: number; totalVerses: number; percent: number } | undefined {
    const saved = this.progress.read(book);
    if (!saved) return undefined;
    const prior = book.chapters.filter(c => c.number < saved.chapter).reduce((sum, c) => sum + c.verseCount, 0);
    const completedVerses = prior + saved.verse;
    const totalVerses = book.verseCount || 1;
    return { ...saved, completedVerses, totalVerses, percent: Math.round((completedVerses / totalVerses) * 100) };
  }
  aggregateProgress(books: readonly ScriptureBook[]): { completedVerses: number; totalVerses: number; percent: number; percentLabel: string; startedBooks: number; completedBooks: number; totalBooks: number } {
    let completedVerses = 0;
    let totalVerses = 0;
    let startedBooks = 0;
    let completedBooks = 0;
    for (const b of books) {
      const total = b.verseCount || b.chapters.reduce((s, c) => s + c.verseCount, 0) || 1;
      totalVerses += total;
      const pos = this.savedProgress(b);
      if (pos) {
        completedVerses += Math.min(pos.completedVerses, total);
        startedBooks++;
        if (pos.completedVerses >= total) completedBooks++;
      }
    }
    const { percent, percentLabel } = this.formatPercent(completedVerses, totalVerses);
    return { completedVerses, totalVerses, percent, percentLabel, startedBooks, completedBooks, totalBooks: books.length };
  }
  vedaProgress(veda: VedaId) {
    return this.aggregateProgress(this.booksForVeda(veda));
  }
  categoryProgress(category: string) {
    return this.aggregateProgress(this.books().filter(b => (b.categories ?? []).includes(category) || (category === 'Religious / Spiritual' && !!b.veda)));
  }
  libraryProgress() {
    return this.aggregateProgress(this.books());
  }
  chapterProgress(book: ScriptureBook, chapterNumber: number, verseCount: number): { completedVerses: number; totalVerses: number; percent: number; percentLabel: string } | undefined {
    const saved = this.progress.read(book);
    if (!saved || saved.chapter < chapterNumber) return undefined;
    const totalVerses = verseCount || 1;
    const completedVerses = saved.chapter > chapterNumber ? totalVerses : Math.min(saved.verse, totalVerses);
    const { percent, percentLabel } = this.formatPercent(completedVerses, totalVerses);
    return { completedVerses, totalVerses, percent, percentLabel };
  }
  readingStatus(book: ScriptureBook): 'started' | 'not-started' | 'completed' {
    const pos = this.savedProgress(book);
    if (!pos) return 'not-started';
    return pos.completedVerses >= pos.totalVerses ? 'completed' : 'started';
  }
  booksForVeda(veda: VedaId): ScriptureBook[] {
    return this.books().filter(b => b.veda === veda);
  }
  vedaHubName(veda: VedaId): string {
    return this.vedaHubs.find(v => v.id === veda)?.name ?? 'Vedas';
  }
  progressCount(filter: 'all' | 'started' | 'not-started' | 'completed'): number {
    const hub = this.vedaHub();
    const list = hub ? this.booksForVeda(hub.id) : this.vedasOverview() ? this.allVedicBooks() : this.ramayanaOverview() ? this.allRamayanaBooks() : this.upanishadsOverview() ? this.allUpanishadBooks() : this.puranasOverview() ? this.allPuranaBooks() : this.books();
    return filter === 'all' ? list.length : list.filter(b => this.readingStatus(b) === filter).length;
  }
  categoryCount(category: string): number {
    const filter = this.progressFilter();
    const list = filter === 'all' ? this.books() : this.books().filter(b => this.readingStatus(b) === filter);
    return category === 'all' ? list.length : list.filter(b => (b.categories ?? []).includes(category)).length;
  }
  categoryLabels(book: ScriptureBook): string {
    return (book.categories ?? []).map(c => this.locale.translate(c)).join(' · ');
  }
  explanation(id: string) { return this.commentary()?.verses.find(v=>v.id===id); }
  private cumulativeVerseNumber(verseNumber: number): number {
    const book = this.book();
    const chapterNum = this.chapter()?.number ?? 1;
    const prior = book?.chapters
      ? book.chapters.filter(c => c.number < chapterNum).reduce((sum, c) => sum + c.verseCount, 0)
      : 0;
    return prior + verseNumber;
  }
  showBookAfterVerse(verseNumber: number): boolean {
    const slug = this.book()?.slug;
    return !!slug && !this.searchQuery() && scriptureBookPool(slug).length > 0 && this.cumulativeVerseNumber(verseNumber)%SCRIPTURE_BOOK_VERSE_INTERVAL===0;
  }
  private shuffledPoolFor(slug: string): RecommendedBook[] {
    const existing = this.shuffledPools.get(slug);
    if (existing) return existing;
    const copy = [...scriptureBookPool(slug)];
    let seed = this.randomBookSeed || 1;
    for (let i = copy.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    this.shuffledPools.set(slug, copy);
    return copy;
  }
  booksAfterVerse(verseNumber: number): RecommendedBook[] {
    const slug = this.book()?.slug;
    if (!slug) return [];
    const chapterNum = this.chapter()?.number ?? 1;
    const key = `${slug}:${chapterNum}:${verseNumber}`;
    const cached = this.verseBookCache.get(key);
    if (cached) return cached;
    const pool = this.shuffledPoolFor(slug);
    if (!pool.length) return [];
    const slot = Math.max(0, Math.floor(this.cumulativeVerseNumber(verseNumber) / SCRIPTURE_BOOK_VERSE_INTERVAL) - 1);
    const selected = [pool[slot % pool.length]];
    this.verseBookCache.set(key, selected);
    return selected;
  }
  private lastSaved: string|null=null;
  private rememberVerse(number: number): void {
    const chapter=this.chapter();
    if(!chapter || this.restoring)return;
    const key=`${chapter.book}/${chapter.number}/${number}`;
    if(this.lastSaved===key)return;
    this.progress.save(chapter.book,chapter.number,number);
    this.lastSaved=key;
  }
  private scrollToFragment(): void {
    if(this.loading()||!this.fragment||(!/^verse-\d+-\d+$/.test(this.fragment)&&this.fragment!=='reading-controls'))return;
    const fragment=this.fragment,version=this.generation;
    setTimeout(()=>{
      if(version!==this.generation || fragment!==this.fragment)return;
      if(fragment==='reading-controls'){
        if(this.chapter()&&!this.restoringHistory)this.viewport.scrollToAnchor(fragment);
        return;
      }
      const verse=this.chapter()?.verses.find(v=>this.anchor(v.id)===fragment);
      if(!verse)return;
      const restoring=this.restoring;
      this.restoring=false;
      this.activeVerse.set(verse.number);
      this.rememberVerse(verse.number);
      const card=this.document.getElementById(fragment);
      if(card){
        if(!restoring && this.focusAnchor===fragment){
          this.focusAnchor=null;
          card.focus({preventScroll:true});
        }
        card.scrollIntoView({behavior:'instant',block:'start'});
      }else this.viewport.scrollToAnchor(fragment);
    },0);
  }
}
