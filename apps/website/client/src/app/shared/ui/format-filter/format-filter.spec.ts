import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FormatFilter } from './format-filter';

describe('FormatFilter', () => {
  it('render_WhenFormatIsActive_MarksItsChipAndLinksEveryFormat', async () => {
    // arrange
    TestBed.configureTestingModule({ imports: [FormatFilter], providers: [provideRouter([])] });
    const fixture: ComponentFixture<FormatFilter> = TestBed.createComponent(FormatFilter);
    fixture.componentRef.setInput('path', '/terminarz');
    fixture.componentRef.setInput('formats', ['stationary', 'online']);
    fixture.componentRef.setInput('active', 'online');

    // act
    await fixture.whenStable();
    const chips: HTMLAnchorElement[] = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('a'),
    );

    // assert
    expect(chips.map((chip: HTMLAnchorElement) => chip.textContent)).toEqual([
      'Wszystkie',
      'Stacjonarne',
      'Online',
    ]);
    expect(chips.map((chip: HTMLAnchorElement) => chip.getAttribute('href'))).toEqual([
      '/terminarz',
      '/terminarz?forma=stacjonarne',
      '/terminarz?forma=online',
    ]);
    expect(chips.map((chip: HTMLAnchorElement) => chip.getAttribute('aria-current'))).toEqual([
      null,
      null,
      'true',
    ]);
  });
});
