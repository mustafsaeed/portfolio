import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { PROFILE, SHOW_BLOG } from './content/profile';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('renders the brand and all nav sections', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.brand')?.textContent).toContain(PROFILE.name);
    const links = [...el.querySelectorAll('.nav li a')].map((a) => a.textContent?.trim());
    expect(links).toEqual(['Home', 'Projects', ...(SHOW_BLOG ? ['Blog'] : []), 'Resume', 'Certifications', 'Contact']);
  });
});
