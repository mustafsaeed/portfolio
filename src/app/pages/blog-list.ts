import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { POSTS } from '../content/posts.generated';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-blog-list',
  imports: [RouterLink, DatePipe],
  template: `
    <h1>Blog</h1>
    <p class="lead">Notes on .NET, Angular and building software.</p>
    @if (tags.length > 1) {
      <div class="tag-filter" role="group" aria-label="Filter by tag">
        <button type="button" [class.active]="!tag()" (click)="tag.set(null)">All</button>
        @for (t of tags; track t) {
          <button type="button" [class.active]="tag() === t" (click)="tag.set(t)">#{{ t }}</button>
        }
      </div>
    }
    <div class="posts">
      @for (post of posts(); track post.slug) {
        <article class="post-item">
          <h2><a [routerLink]="['/blog', post.slug]">{{ post.title }}</a></h2>
          <p class="meta">
            <time [attr.datetime]="post.date">{{ post.date | date: 'longDate' }}</time> · {{ post.readingMinutes }} min read
          </p>
          <p>{{ post.summary }}</p>
        </article>
      } @empty {
        <p>No posts yet.</p>
      }
    </div>
  `,
})
export class BlogListPage {
  protected readonly tags = [...new Set(POSTS.flatMap((p) => p.tags))].sort();
  protected readonly tag = signal<string | null>(null);
  protected readonly posts = computed(() => {
    const t = this.tag();
    return t ? POSTS.filter((p) => p.tags.includes(t)) : POSTS;
  });

  constructor() {
    inject(SeoService).set({ title: 'Blog', path: '/blog', description: 'Articles by Mustafa Saeed on software engineering, infrastructure, .NET and Angular.' });
  }
}
