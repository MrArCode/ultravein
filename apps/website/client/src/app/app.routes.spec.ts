import { registerLocaleData } from '@angular/common';
import localePl from '@angular/common/locales/pl';
import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Route, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { Clock } from './core/clock';
import { PageTitleStrategy } from './core/page-title-strategy';
import { CourseProgram } from './features/courses/course';
import { COURSE_PROGRAMS } from './features/courses/courses-data';
import { FOOTER_EXTRA_ITEMS, NAV_ITEMS, NavItem } from './layout/navigation';

/** What a visitor and a search engine see of a page, and where it leads. */
interface PageFacts {
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly headings: number;
  readonly ids: ReadonlySet<string>;
  readonly links: readonly string[];
}

const PAGES: readonly string[] = [
  ...routes
    .map((route: Route) => `/${route.path}`)
    .filter((path: string) => path !== '/**' && !path.includes(':')),
  ...COURSE_PROGRAMS.map((program: CourseProgram) => `/kursy/${program.slug}`),
];

describe('routes', () => {
  let pages: readonly PageFacts[];

  beforeEach(async () => {
    registerLocaleData(localePl);
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: LOCALE_ID, useValue: 'pl' },
        { provide: Clock, useValue: { today: () => '2026-12-25' } },
      ],
    });
    const harness: RouterTestingHarness = await RouterTestingHarness.create();
    const visited: PageFacts[] = [];
    for (const path of PAGES) {
      await harness.navigateByUrl(path);
      const element: HTMLElement = harness.routeNativeElement!;
      visited.push({
        path,
        title: document.title,
        description: document.querySelector<HTMLMetaElement>('meta[name="description"]')!.content,
        headings: element.querySelectorAll('h1').length,
        ids: new Set(Array.from(element.querySelectorAll('[id]'), (part: Element) => part.id)),
        links: Array.from(element.querySelectorAll('a[href^="/"]'), (link: Element) =>
          link.getAttribute('href')!,
        ),
      });
    }
    pages = visited;
  });

  it('navigate_WhenPageExists_ShowsOneHeadingAndATitleAndDescriptionOfItsOwn', () => {
    // arrange
    const real: PageFacts[] = pages.filter((page: PageFacts) => page.path !== '/nie-znaleziono');

    // act
    const headings: number[] = pages.map((page: PageFacts) => page.headings);
    const titles: Set<string> = new Set(real.map((page: PageFacts) => page.title));
    const descriptions: Set<string> = new Set(real.map((page: PageFacts) => page.description));

    // assert
    expect(headings.every((count: number) => count === 1)).toBe(true);
    expect(titles.size).toBe(real.length);
    expect(descriptions.size).toBe(real.length);
  });

  it('navigate_WhenPageLinksToAnother_ThePageAndTheSectionExist', () => {
    // arrange
    const known: Map<string, ReadonlySet<string>> = new Map(
      pages.map((page: PageFacts) => [page.path, page.ids]),
    );

    // act
    const broken: string[] = pages.flatMap((page: PageFacts) =>
      page.links
        .filter((link: string) => {
          const [address, section]: string[] = link.split('#');
          const ids: ReadonlySet<string> | undefined = known.get(address.split('?')[0]);
          return ids === undefined || (section !== undefined && !ids.has(section));
        })
        .map((link: string) => `${page.path} -> ${link}`),
    );

    // assert
    expect(pages.flatMap((page: PageFacts) => page.links).length).toBeGreaterThan(50);
    expect(broken).toEqual([]);
  });

  it('navigate_WhenMenuOrFooterItemIsChosen_ThePageExists', () => {
    // arrange
    const items: readonly NavItem[] = [...NAV_ITEMS, ...FOOTER_EXTRA_ITEMS];

    // act
    const missing: string[] = items
      .map((item: NavItem) => item.path)
      .filter((path: string) => !PAGES.includes(path));

    // assert
    expect(missing).toEqual([]);
  });
});

describe('course route', () => {
  it('navigate_WhenCourseDoesNotExist_HidesThePageFromSearchEngines', async () => {
    // arrange
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: TitleStrategy, useExisting: PageTitleStrategy },
      ],
    });
    const harness: RouterTestingHarness = await RouterTestingHarness.create();

    // act
    await harness.navigateByUrl('/kursy/nie-ma');

    // assert
    expect(document.querySelector<HTMLMetaElement>('meta[name="robots"]')?.content).toBe('noindex');
    expect(document.querySelector('link[rel="canonical"]')).toBeNull();
  });
});
