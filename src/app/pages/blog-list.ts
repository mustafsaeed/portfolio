import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { POSTS } from '../content/posts.generated';
import { usePage } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-blog-list',
  imports: [RouterLink, DatePipe],
  template: `
    <h1>{{ t.blog.title }}</h1>
    <p class="lead">{{ t.blog.lead }}</p>
    @if (tags.length > 1) {
      <div class="tag-filter" role="group" [attr.aria-label]="t.blog.filter">
        <button type="button" [class.active]="!tag()" (click)="tag.set(null)">{{ t.blog.all }}</button>
        @for (tg of tags; track tg) {
          <button type="button" [class.active]="tag() === tg" (click)="tag.set(tg)">#{{ tg }}</button>
        }
      </div>
    }
    <div class="posts">
      @for (post of posts(); track post.slug) {
        <article class="post-item">
          <h2><a [routerLink]="link('/blog/' + post.slug)">{{ post.title }}</a></h2>
          <p class="meta">
            <time [attr.datetime]="post.date">{{ post.date | date: 'longDate' : undefined : locale }}</time> · {{ post.readingMinutes }} {{ t.blog.minRead }}
          </p>
          <p>{{ post.summary }}</p>
        </article>
      } @empty {
        <p>{{ t.blog.none }}</p>
      }
    </div>
  `,
})
export class BlogListPage {
  private readonly page = usePage();
  protected readonly t = this.page.t;
  protected readonly locale = this.page.locale;
  protected readonly link = this.page.link;
  private readonly all = POSTS.filter((p) => p.lang === this.page.lang);
  protected readonly tags = [...new Set(this.all.flatMap((p) => p.tags))].sort();
  protected readonly tag = signal<string | null>(null);
  protected readonly posts = computed(() => {
    const tg = this.tag();
    return tg ? this.all.filter((p) => p.tags.includes(tg)) : this.all;
  });

  constructor() {
    inject(SeoService).set({ lang: this.page.lang, title: this.t.blog.title, path: '/blog', description: this.t.blog.seo });
  }
}
