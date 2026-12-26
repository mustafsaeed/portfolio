import { Routes } from '@angular/router';
import { SHOW_BLOG } from './content/profile';
import type { Lang } from './i18n/i18n';

/** The site's pages, tagged with their language. English lives at the root, Spanish under /es. */
function pages(lang: Lang): Routes {
  const data = { lang };
  return [
    { path: '', data, loadComponent: () => import('./pages/home').then((m) => m.HomePage) },
    { path: 'projects', data, loadComponent: () => import('./pages/projects').then((m) => m.ProjectsPage) },
    { path: 'products', data, loadComponent: () => import('./pages/products').then((m) => m.ProductsPage) },
    { path: 'products/:slug', data, loadComponent: () => import('./pages/product').then((m) => m.ProductPage) },
    { path: 'products/:slug/privacy', data, loadComponent: () => import('./pages/product-privacy').then((m) => m.ProductPrivacyPage) },
    ...(SHOW_BLOG
      ? [
          { path: 'blog', data, loadComponent: () => import('./pages/blog-list').then((m) => m.BlogListPage) },
          { path: 'blog/:slug', data, loadComponent: () => import('./pages/blog-post').then((m) => m.BlogPostPage) },
        ]
      : []),
    { path: 'resume', data, loadComponent: () => import('./pages/resume').then((m) => m.ResumePage) },
    { path: 'certifications', data, loadComponent: () => import('./pages/certifications').then((m) => m.CertificationsPage) },
    { path: 'work-with-me', data, loadComponent: () => import('./pages/work-with-me').then((m) => m.WorkWithMePage) },
    { path: 'contact', data, loadComponent: () => import('./pages/contact').then((m) => m.ContactPage) },
  ];
}

export const routes: Routes = [
  { path: 'es', children: [...pages('es'), { path: '**', data: { lang: 'es' }, loadComponent: () => import('./pages/not-found').then((m) => m.NotFoundPage) }] },
  { path: 'products/:slug/privacy/ar', data: { lang: 'en', docLang: 'ar' }, loadComponent: () => import('./pages/product-privacy').then((m) => m.ProductPrivacyPage) },
  ...pages('en'),
  { path: '**', data: { lang: 'en' }, loadComponent: () => import('./pages/not-found').then((m) => m.NotFoundPage) },
];
