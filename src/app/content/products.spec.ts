import { content } from './content';
import { PRODUCT_DOCS } from './product-docs.generated';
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

  it('links to the store only once the listing is live', () => {
    for (const p of PRODUCTS) {
      expect(p.status === 'available').toBe(Boolean(p.storeUrl));
    }
  });
});
