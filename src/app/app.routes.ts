import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { MustReadComponent } from './components/must-read/must-read.component';
import { ArticleDetailComponent } from './pages/article-detail/article-detail.component';
import { BlogsComponent } from './pages/blogs/blogs.component';
import { BlogDetailComponent } from './pages/blog-detail/blog-detail.component';
import { HomeComponent } from './pages/home/home.component';
import { SearchComponent } from './pages/search/search.component';
import { ArticleService } from './services/article.service';
import { articleRoute } from './utils/article-route';

const canonicalArticleGuard: CanActivateFn = async route => {
  const articles = inject(ArticleService);
  const router = inject(Router);
  await articles.whenReady();
  const article = articles.getBySlug(route.paramMap.get('slug') ?? '');
  return article?.period === 'world-history' && !article.relatedTo
    ? router.createUrlTree(articleRoute(article), { queryParams: route.queryParams })
    : true;
};

const nestedWorldHistoryGuard: CanActivateFn = route =>
  inject(Router).createUrlTree(['/article', route.paramMap.get('slug')], { queryParams: route.queryParams });

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'blogs', component: BlogsComponent },
  { path: 'blogs/:slug', component: BlogDetailComponent },
  { path: 'books', component: MustReadComponent },
  { path: 'book-reviews', component: MustReadComponent },
  { path: 'book-reviews/:slug', loadComponent: () => import('./pages/book-review-detail/book-review-detail.component').then(m => m.BookReviewDetailComponent) },
  { path: 'search', component: SearchComponent },
  { path: 'learn-sanskrit', loadComponent: () => import('./pages/learn-sanskrit/learn-sanskrit.component').then(m => m.LearnSanskritComponent) },
  { path: 'learn-sanskrit/:lesson', loadComponent: () => import('./pages/learn-sanskrit/learn-sanskrit.component').then(m => m.LearnSanskritComponent) },
  { path: 'scriptures', loadComponent: () => import('./pages/scriptures/scriptures.component').then(m => m.ScripturesComponent) },
  { path: 'scriptures/vedas', data: { vedasOverview: true }, loadComponent: () => import('./pages/scriptures/scriptures.component').then(m => m.ScripturesComponent) },
  { path: 'scriptures/vedas/:veda', loadComponent: () => import('./pages/scriptures/scriptures.component').then(m => m.ScripturesComponent) },
  { path: 'scriptures/ramayana', data: { ramayanaOverview: true }, loadComponent: () => import('./pages/scriptures/scriptures.component').then(m => m.ScripturesComponent) },
  { path: 'scriptures/upanishads', data: { upanishadsOverview: true }, loadComponent: () => import('./pages/scriptures/scriptures.component').then(m => m.ScripturesComponent) },
  { path: 'scriptures/puranas', data: { puranasOverview: true }, loadComponent: () => import('./pages/scriptures/scriptures.component').then(m => m.ScripturesComponent) },
  { path: 'scriptures/:slug', loadComponent: () => import('./pages/scriptures/scriptures.component').then(m => m.ScripturesComponent) },
  { path: 'scriptures/:slug/:chapter', loadComponent: () => import('./pages/scriptures/scriptures.component').then(m => m.ScripturesComponent) },
  { path: 'worldhistory/:eventSlug/:slug', component: ArticleDetailComponent, canActivate: [nestedWorldHistoryGuard] },
  { path: 'worldhistory/:slug', component: ArticleDetailComponent },
  { path: 'article/:slug', component: ArticleDetailComponent, canActivate: [canonicalArticleGuard] },
  { path: 'post/:slug', redirectTo: 'article/:slug', pathMatch: 'full' },
  { path: 'period/:slug', loadComponent: () => import('./pages/period-detail/period-detail.component').then(m => m.PeriodDetailComponent) },
  { path: 'polity/:slug', loadComponent: () => import('./pages/period-detail/period-detail.component').then(m => m.PeriodDetailComponent) },
  { path: 'theme/:slug', loadComponent: () => import('./pages/period-detail/period-detail.component').then(m => m.PeriodDetailComponent) },
  { path: 'personality/:slug', loadComponent: () => import('./pages/period-detail/period-detail.component').then(m => m.PeriodDetailComponent) },
  { path: 'dev', redirectTo: () => '/?dev=true', pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];
