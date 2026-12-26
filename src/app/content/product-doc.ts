/** A legal page of a product (its privacy policy), generated from content/products/<slug>/*.md. */
export interface ProductDoc {
  product: string;
  kind: 'privacy';
  /** Arabic exists only for apps that are in Arabic; the rest of the site is not translated. */
  lang: 'en' | 'es' | 'ar';
  title: string;
  /** ISO date the text last changed. */
  updated: string;
  html: string;
}
