import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PUBLICATIONS } from '../../core/data/publications.data';
import { Publication } from '../../core/models/publication';
import { Publications } from './publications';

describe('Publications', () => {
  it('render_WhenCitationEndsWithDoi_LinksToTheArticle', async () => {
    // arrange
    const fixture: ComponentFixture<Publications> = TestBed.createComponent(Publications);

    // act
    await fixture.whenStable();
    const links: string[] = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>('.year__item a'),
      (link: HTMLAnchorElement) => link.href,
    );

    // assert
    expect(links).toContain('https://doi.org/10.1177/11297298251316956');
    expect(links).toContain('https://doi.org/10.5114/ppiel.2026.165809');
  });

  it('render_WhenCitationsHaveDoi_LinksAllOfThem', async () => {
    // arrange
    const withDoi: number = PUBLICATIONS.filter((publication: Publication) =>
      publication.citation.includes('doi:'),
    ).length;
    const fixture: ComponentFixture<Publications> = TestBed.createComponent(Publications);

    // act
    await fixture.whenStable();
    const links: NodeListOf<Element> = (fixture.nativeElement as HTMLElement).querySelectorAll(
      '.year__item a[href^="https://doi.org/10."]',
    );

    // assert
    expect(links).toHaveLength(withDoi);
  });

  it('selectYear_WhenFilteringAndResetting_UpdatesTheListAndCountTogether', async () => {
    // arrange
    const fixture: ComponentFixture<Publications> = TestBed.createComponent(Publications);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement as HTMLElement;
    const filters: NodeListOf<HTMLButtonElement> = page.querySelectorAll(
      '.publications__filters button',
    );
    const year: number = Number(filters[1].textContent);
    const expected: number = PUBLICATIONS.filter(
      (publication: Publication) => publication.year === year,
    ).length;
    const count: HTMLElement | null = page.querySelector('[aria-live="polite"] strong');

    // act
    filters[1].click();
    await fixture.whenStable();
    const filteredTitles: string[] = Array.from(
      page.querySelectorAll('.year__title'),
      (heading: Element) => heading.textContent.trim(),
    );
    const filteredRows: number = page.querySelectorAll('.year__item').length;
    const filteredCount: string | undefined = count?.textContent;
    filters[0].click();
    await fixture.whenStable();

    // assert
    expect(filteredTitles).toEqual([String(year)]);
    expect(filteredRows).toBe(expected);
    expect(filteredCount).toBe(String(expected));
    expect(filters[0].getAttribute('aria-pressed')).toBe('true');
    expect(page.querySelectorAll('.year__item')).toHaveLength(PUBLICATIONS.length);
    expect(count?.textContent).toBe(String(PUBLICATIONS.length));
  });
});
