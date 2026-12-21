import { Component, computed, effect, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { POSTS } from '../content/posts.generated';
import { SeoService, pageUrl } from '../shared/seo.service';
import { PROFILE } from '../content/profile';
import { NotFoundPage } from './not-found';

@Component({
  selector: 'app-blog-post',
  imports: [RouterLink, DatePipe, NotFoundPage],
  template: `
    @if (post(); as p) {
      <article class="article">
        <a routerLink="/blog" class="back">← All posts</a>
        <h1>{{ p.title }}</h1>
        <p class="meta">
          <time [attr.datetime]="p.date">{{ p.date | date: 'longDate' }}</time> · {{ p.readingMinutes }} min read
        </p>
        <ul class="tags">
          @for (t of p.tags; track t) { <li>#{{ t }}</li> }
        </ul>
        <!-- HTML is generated at build time from our own Markdown files. -->
        <div class="prose" [innerHTML]="p.html"></div>
      </article>
    } @else {
      <app-not-found />
    }
  `,
})
export class BlogPostPage {
  readonly slug = input.required<string>();
  protected readonly post = computed(() => POSTS.find((p) => p.slug === this.slug()));

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const p = this.post();
      if (!p) return;
      const url = pageUrl(`/blog/${p.slug}`);
      seo.set({
        title: p.title,
        description: p.summary,
        path: `/blog/${p.slug}`,
        type: 'article',
        image: p.image,
        publishedTime: p.date,
        jsonLd: {
          '@type': 'BlogPosting',
          headline: p.title,
          description: p.summary,
          datePublished: p.date,
          dateModified: p.date,
          url,
          mainEntityOfPage: url,
          image: `${PROFILE.siteUrl}${p.image ?? PROFILE.ogImage}`,
          keywords: p.tags.join(', '),
          author: { '@type': 'Person', name: PROFILE.name, url: PROFILE.siteUrl },
          publisher: { '@type': 'Person', name: PROFILE.name, url: PROFILE.siteUrl },
        },
      });
    });
  }
}
