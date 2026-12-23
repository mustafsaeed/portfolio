/** A legal page of a product (its privacy policy), generated from content/products/<slug>/*.md. */
export interface ProductDoc {
  product: string;
  kind: 'privacy';
  lang: 'en' | 'es';
  title: string;
  /** ISO date the text last changed. */
  updated: string;
  html: string;
}
