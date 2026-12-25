import { registerLocaleData } from '@angular/common';
import localePl from '@angular/common/locales/pl';
import { LOCALE_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Clock } from '../../../../core/services/clock';
import { UpcomingCourses } from './upcoming-courses';

describe('UpcomingCourses', () => {
  beforeAll(() => {
    registerLocaleData(localePl);
  });

  async function render(today: string): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [UpcomingCourses],
      providers: [
        provideRouter([]),
        { provide: LOCALE_ID, useValue: 'pl' },
        { provide: Clock, useValue: { today: () => today } },
      ],
    }).compileComponents();
    const fixture: ComponentFixture<UpcomingCourses> = TestBed.createComponent(UpcomingCourses);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('render_WhenFourEditionsAreAvailable_LinksTheNearestThreeToTheirCourses', async () => {
    // arrange
    const today: string = '2026-12-17';

    // act
    const element: HTMLElement = await render(today);
    const links: HTMLAnchorElement[] = Array.from(element.querySelectorAll('li a'));

    // assert
    expect(links.map((link: HTMLAnchorElement) => link.getAttribute('href'))).toEqual([
      '/kursy/iv-pro-kaniulacja-naczyn-obwodowych',
      '/kursy/central-line-care',
      '/kursy/ratowac-czy-usuwac',
    ]);
    expect(element.querySelector('.event__location')?.textContent).toContain('Warszawa');
    expect(element.querySelector('.event__price')?.textContent).toBe('1500\u00a0zł');
    expect(element.querySelector('time')?.dateTime).toBe('2027-04-17');
    expect(element.querySelector('time')?.textContent).toContain('kwi');
  });

  it('render_WhenCourseHasNoShortLabel_DisplaysItsTitleAndLocation', async () => {
    // arrange
    const today: string = '2026-12-14';

    // act
    const element: HTMLElement = await render(today);

    // assert
    expect(element.querySelector('li strong')?.textContent).toContain('cewnikiem centralnym');
    expect(element.querySelector('li')?.textContent).toContain('Online');
  });

  it('render_WhenNoEditionsRemain_LinksToCatalog', async () => {
    // arrange
    const today: string = '2027-07-01';

    // act
    const element: HTMLElement = await render(today);

    // assert
    expect(element.querySelector('time')).toBeNull();
    expect(element.querySelector('a[href="/kursy"]')).not.toBeNull();
  });
});
