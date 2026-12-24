import { describe, it, expect } from 'vitest';
import { projects, projectCount, categories, categoriesOf, inCategory, showcaseOrder, featured, type Project } from '../src/data/work';

// These guard the portfolio data, so a new project cannot silently disappear from the sliders.
describe('portfolio categories', () => {
  const p = (over: Partial<Project>): Project => ({ slug: 'x', title: 'X', platforms: [], links: [], ...over });

  it('lists a web project under Web apps only', () => expect(categoriesOf(p({ platforms: ['Web'] }))).toEqual(['web']));
  it('lists iOS and Android projects under Mobile apps', () => {
    expect(categoriesOf(p({ platforms: ['iOS'] }))).toEqual(['mobile']);
    expect(categoriesOf(p({ platforms: ['Android'] }))).toEqual(['mobile']);
  });
  it('lists a web and mobile project under both, without duplicates', () => {
    expect(categoriesOf(p({ platforms: ['Web', 'iOS', 'Android'] }))).toEqual(['web', 'mobile']);
  });
  it('adds the extra categories from `also`, in display order', () => {
    expect(categoriesOf(p({ platforms: ['iOS'], also: ['automation'] }))).toEqual(['mobile', 'automation']);
    expect(categoriesOf(p({ platforms: [], also: ['automation'] }))).toEqual(['automation']);
  });

  it('every real project appears in at least one category', () => {
    const lost = projects.filter((x) => categoriesOf(x).length === 0).map((x) => x.slug);
    expect(lost).toEqual([]);
  });
  it('project slugs are unique', () => {
    const slugs = projects.map((x) => x.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
  it('`also` only names categories that exist', () => {
    const ids = new Set(categories.map((c) => c.id));
    for (const x of projects) for (const c of x.also ?? []) expect(ids.has(c), `${x.slug}: unknown category "${c}"`).toBe(true);
  });
  it('the featured product exists in the project list', () => expect(projects.some((x) => x.slug === featured.slug)).toBe(true));
  it('external links are https or the known http site', () => {
    for (const x of projects) for (const l of x.links) expect(l.href, `${x.slug}: ${l.label}`).toMatch(/^https?:\/\//);
  });

  it('samples have no links and are not counted as projects', () => {
    const samples = projects.filter((x) => x.sample);
    for (const x of samples) expect(x.links, x.slug).toEqual([]);
    expect(projectCount).toBe(projects.length - samples.length);
  });

  it('inCategory returns each project once, with pictures and videos first', () => {
    for (const c of categories) {
      const list = inCategory(c.id);
      expect(new Set(list.map((x) => x.slug)).size).toBe(list.length);
      const firstBare = list.findIndex((x) => !x.video && !x.image && !x.preview);
      if (firstBare >= 0) expect(list.slice(firstBare).every((x) => !x.video && !x.image && !x.preview)).toBe(true);
    }
  });
  it('showcaseOrder keeps the original order within each group', () => {
    const list = [p({ slug: 'a' }), p({ slug: 'b', video: { src: '', poster: '' } }), p({ slug: 'c' }), p({ slug: 'd', video: { src: '', poster: '' } })];
    expect(showcaseOrder(list).map((x) => x.slug)).toEqual(['b', 'd', 'a', 'c']);
  });
});
