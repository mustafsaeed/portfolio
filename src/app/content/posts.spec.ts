import { POSTS } from './posts.generated';

describe('generated posts', () => {
  it('have unique slugs and are sorted newest first', () => {
    const slugs = POSTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const dates = POSTS.map((p) => p.date);
    expect([...dates].sort().reverse()).toEqual(dates);
  });
});
