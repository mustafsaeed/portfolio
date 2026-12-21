import { POSTS } from './posts.generated';

describe('generated posts', () => {
  it('have unique slugs per language and are sorted newest first', () => {
    for (const lang of ['en', 'es'] as const) {
      const posts = POSTS.filter((p) => p.lang === lang);
      const slugs = posts.map((p) => p.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      const dates = posts.map((p) => p.date);
      expect([...dates].sort().reverse()).toEqual(dates);
    }
  });

  it('only has Spanish posts that translate an English one', () => {
    const en = new Set(POSTS.filter((p) => p.lang === 'en').map((p) => p.slug));
    for (const p of POSTS.filter((p) => p.lang === 'es')) expect(en.has(p.slug)).toBe(true);
  });
});
