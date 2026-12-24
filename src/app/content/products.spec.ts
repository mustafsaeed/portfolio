import { content } from './content';
import { PRODUCT_DOCS } from './product-docs.generated';
import { POSTS } from './posts.generated';
import { PRODUCTS, PRODUCTS_ES } from './products';

describe('products', () => {
  it('has a Spanish translation for every product, keeping shared data', () => {
    const es = content('es').products;
    expect(es.length).toBe(PRODUCTS.length);
    for (const p of PRODUCTS) {
      expect(PRODUCTS_ES[p.slug]).toBeDefined();
      const t = es.find((x) => x.slug === p.slug)!;
      expect(t.tagline).not.toBe(p.tagline);
      expect(t.features.length).toBe(p.features.length);
      // Spanish screenshots show the Spanish app: the same shots, in order, as <name>.es.png.
      expect(t.screenshots.map((s) => s.src)).toEqual(p.screenshots.map((s) => s.src.replace(/\.png$/, '.es.png')));
      expect(t.offer).toEqual(p.offer);
    }
  });

  it('has a privacy policy in both languages for every product', () => {
    for (const p of PRODUCTS) {
      for (const lang of ['en', 'es'] as const) {
        const doc = PRODUCT_DOCS.find((d) => d.product === p.slug && d.kind === 'privacy' && d.lang === lang);
        expect(doc?.html).toContain(p.supportEmail);
      }
    }
  });

  it('links only to blog posts that exist in both languages', () => {
    for (const p of PRODUCTS.filter((x) => x.post)) {
      for (const lang of ['en', 'es'] as const) {
        expect(POSTS.some((post) => post.slug === p.post && post.lang === lang && !post.draft)).toBe(true);
      }
    }
  });

  it('has a store link for every available product', () => {
    for (const p of PRODUCTS) {
      if (p.status === 'available') expect(p.storeUrl).toBeTruthy();
    }
  });

  it('uses Microsoft Store links with a 12-character Store ID', () => {
    for (const p of PRODUCTS.filter((x) => x.storeUrl)) {
      expect(p.storeUrl).toMatch(/^https:\/\/apps\.microsoft\.com\/detail\/9[A-Z0-9]{11}$/);
    }
  });
});
