import { SecurityContext } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { POSTS } from '../content/posts.generated';
import { BlogPostPage } from './blog-post';

/** Post HTML is bound with [innerHTML], so Angular's sanitizer decides what reaches the page. */
function sanitized(html: string): HTMLElement {
  const clean = TestBed.inject(DomSanitizer).sanitize(SecurityContext.HTML, html) ?? '';
  const div = document.createElement('div');
  div.innerHTML = clean;
  return div;
}

function expectPlayableVideo(root: ParentNode) {
  const video = root.querySelector('figure > video');
  expect(video).not.toBeNull();
  expect(video!.hasAttribute('controls')).toBe(true);
  expect(video!.hasAttribute('muted')).toBe(true);
  expect(video!.hasAttribute('autoplay')).toBe(false);
  expect(video!.getAttribute('preload')).toBe('metadata');
  expect(video!.getAttribute('poster')).toMatch(/^\/assets\/blog\/timepaid\/.+\.webp$/);
  const source = video!.querySelector('source');
  expect(source?.getAttribute('src')).toMatch(/^\/assets\/blog\/timepaid\/.+\.mp4$/);
  expect(source?.getAttribute('type')).toBe('video/mp4');
  // The text description sits next to the video, inside the same figure.
  expect(video!.parentElement!.querySelector('figcaption')?.textContent?.trim().length).toBeGreaterThan(100);
}

describe('BlogPostPage', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [BlogPostPage], providers: [provideRouter([])] });
  });

  it('renders the Timepaid post with its demo video intact', async () => {
    const fixture = TestBed.createComponent(BlogPostPage);
    fixture.componentRef.setInput('slug', 'timepaid');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Timepaid');
    expectPlayableVideo(el.querySelector('.prose')!);
  });

  it('keeps the video through the sanitizer in both languages', () => {
    for (const lang of ['en', 'es'] as const) {
      const post = POSTS.find((p) => p.slug === 'timepaid' && p.lang === lang);
      expect(post).toBeDefined();
      expectPlayableVideo(sanitized(post!.html));
    }
  });
});
