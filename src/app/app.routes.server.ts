import { RenderMode, ServerRoute } from '@angular/ssr';
import { POSTS } from './content/posts.generated';
import { SHOW_BLOG } from './content/profile';

// Every route is prerendered to static HTML at build time (no server needed).
export const serverRoutes: ServerRoute[] = [
  ...(SHOW_BLOG
    ? [
        {
          path: 'blog/:slug',
          renderMode: RenderMode.Prerender as const,
          getPrerenderParams: async () => POSTS.map((p) => ({ slug: p.slug })),
        },
      ]
    : []),
  { path: '**', renderMode: RenderMode.Prerender },
];
