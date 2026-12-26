import { RenderMode, ServerRoute } from '@angular/ssr';
import { POSTS } from './content/posts.generated';
import { SHOW_BLOG } from './content/profile';
import { PRODUCT_DOCS } from './content/product-docs.generated';
import { PRODUCTS } from './content/products';

// Every route is prerendered to static HTML at build time (no server needed).
export const serverRoutes: ServerRoute[] = [
  ...(SHOW_BLOG
    ? [
        {
          path: 'blog/:slug',
          renderMode: RenderMode.Prerender as const,
          getPrerenderParams: async () => POSTS.filter((p) => p.lang === 'en').map((p) => ({ slug: p.slug })),
        },
        {
          path: 'es/blog/:slug',
          renderMode: RenderMode.Prerender as const,
          getPrerenderParams: async () => POSTS.filter((p) => p.lang === 'es').map((p) => ({ slug: p.slug })),
        },
      ]
    : []),
  // Each product's page and privacy policy, in both languages.
  ...['products/:slug', 'products/:slug/privacy', 'es/products/:slug', 'es/products/:slug/privacy'].map((path) => ({
    path,
    renderMode: RenderMode.Prerender as const,
    getPrerenderParams: async () => PRODUCTS.map((p) => ({ slug: p.slug })),
  })),
  {
    path: 'products/:slug/privacy/ar',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PRODUCT_DOCS.filter((d) => d.lang === 'ar').map((d) => ({ slug: d.product })),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
