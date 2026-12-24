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

  it('gives every image alt text and keeps media local, never autoplaying', () => {
    for (const p of POSTS) {
      const doc = new DOMParser().parseFromString(p.html, 'text/html');
      for (const img of doc.querySelectorAll('img')) expect(img.getAttribute('alt')?.trim(), `${p.slug}/${p.lang}`).toBeTruthy();
      for (const video of doc.querySelectorAll('video')) {
        expect(video.hasAttribute('autoplay')).toBe(false);
        expect(video.hasAttribute('controls')).toBe(true);
        expect(video.hasAttribute('muted')).toBe(true);
        expect(video.closest('figure')?.querySelector('figcaption')?.textContent?.trim()).toBeTruthy();
        const sources = [video.getAttribute('src'), video.getAttribute('poster'), ...[...video.querySelectorAll('source')].map((s) => s.getAttribute('src'))];
        for (const src of sources.filter((s) => s !== null)) expect(src).toMatch(/^\/assets\//);
      }
    }
  });

  it('only has Spanish posts that translate an English one', () => {
    const en = new Set(POSTS.filter((p) => p.lang === 'en').map((p) => p.slug));
    for (const p of POSTS.filter((p) => p.lang === 'es')) expect(en.has(p.slug)).toBe(true);
  });
});
