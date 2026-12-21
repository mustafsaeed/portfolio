export interface Post {
  slug: string;
  lang: 'en' | 'es';
  title: string;
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
  readingMinutes: number;
  /** Optional social sharing image (1200×630), from the post's front matter. */
  image?: string;
  html: string;
}
