import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, TitleStrategy } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { PageTitleStrategy } from './page-title-strategy';

@Component({ template: '' })
class EmptyPage {}

describe('PageTitleStrategy', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', title: 'Start', component: EmptyPage },
          { path: 'kursy', title: 'Kursy', component: EmptyPage },
          { path: '**', title: 'Brak strony', data: { missing: true }, component: EmptyPage },
        ]),
        { provide: TitleStrategy, useExisting: PageTitleStrategy },
      ],
    });
    harness = await RouterTestingHarness.create();
  });

  function read(selector: string, attribute: string): string | null {
    const found: NodeListOf<Element> = document.head.querySelectorAll(selector);
    expect(found.length).toBeLessThanOrEqual(1);
    return found[0]?.getAttribute(attribute) ?? null;
  }

  it('updateTitle_WhenAddressHasAFilter_NamesThePageWithoutIt', async () => {
    // arrange
    await harness.navigateByUrl('/');

    // act
    await harness.navigateByUrl('/kursy?forma=online#lista');

    // assert
    expect(document.title).toBe('Kursy');
    expect(read('link[rel="canonical"]', 'href')).toBe('https://ultravein.pl/kursy/');
    expect(read('meta[property="og:url"]', 'content')).toBe('https://ultravein.pl/kursy/');
    expect(read('meta[property="og:title"]', 'content')).toBe('Kursy');
    expect(read('meta[name="robots"]', 'content')).toBeNull();
  });

  it('updateTitle_WhenPageDoesNotExist_HidesItFromSearchEngines', async () => {
    // arrange
    await harness.navigateByUrl('/kursy');

    // act
    await harness.navigateByUrl('/nie-ma-takiej-strony');

    // assert
    expect(read('meta[name="robots"]', 'content')).toBe('noindex');
    expect(read('link[rel="canonical"]', 'href')).toBeNull();
  });

  it('updateTitle_WhenVisitorReturnsFromAMissingPage_ShowsThePageAgain', async () => {
    // arrange
    await harness.navigateByUrl('/nie-ma-takiej-strony');

    // act
    await harness.navigateByUrl('/');

    // assert
    expect(read('meta[name="robots"]', 'content')).toBeNull();
    expect(read('link[rel="canonical"]', 'href')).toBe('https://ultravein.pl/');
  });
});
