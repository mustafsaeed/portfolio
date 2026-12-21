import { Routes } from '@angular/router';
import { SHOW_BLOG } from './content/profile';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home').then((m) => m.HomePage) },
  { path: 'projects', loadComponent: () => import('./pages/projects').then((m) => m.ProjectsPage) },
  ...(SHOW_BLOG
    ? [
        { path: 'blog', loadComponent: () => import('./pages/blog-list').then((m) => m.BlogListPage) },
        { path: 'blog/:slug', loadComponent: () => import('./pages/blog-post').then((m) => m.BlogPostPage) },
      ]
    : []),
  { path: 'resume', loadComponent: () => import('./pages/resume').then((m) => m.ResumePage) },
  { path: 'certifications', loadComponent: () => import('./pages/certifications').then((m) => m.CertificationsPage) },
  { path: 'contact', loadComponent: () => import('./pages/contact').then((m) => m.ContactPage) },
  { path: '**', loadComponent: () => import('./pages/not-found').then((m) => m.NotFoundPage) },
];
