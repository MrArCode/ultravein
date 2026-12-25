import { registerLocaleData } from '@angular/common';
import localePl from '@angular/common/locales/pl';
import { LOCALE_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Clock } from '../../../core/services/clock';
import { CourseCatalog } from './course-catalog';

describe('CourseCatalog', () => {
  beforeAll(() => {
    registerLocaleData(localePl);
  });

  async function render(format: string | undefined): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [CourseCatalog],
      providers: [
        provideRouter([]),
        { provide: LOCALE_ID, useValue: 'pl' },
        { provide: Clock, useValue: { today: () => '2026-12-25' } },
      ],
    }).compileComponents();
    const fixture: ComponentFixture<CourseCatalog> = TestBed.createComponent(CourseCatalog);
    fixture.componentRef.setInput('forma', format);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('render_WhenFilterIsNotSet_StartsWithTheNearestCourseAndEndsWithTheHospitalOffer', async () => {
    // arrange
    const format: undefined = undefined;

    // act
    const element: HTMLElement = await render(format);
    const links: (string | null)[] = Array.from(
      element.querySelectorAll('.uv-cards a'),
      (link: Element) => link.getAttribute('href'),
    );

    // assert
    expect(links[0]).toBe('/kursy/iv-pro-kaniulacja-naczyn-obwodowych');
    expect(links.at(-1)).toBe('/dla-placowek');
    expect(links).toHaveLength(12);
  });

  it('render_WhenFormatIsChosen_ShowsAndAnnouncesOnlyItsCourses', async () => {
    // arrange
    const format: string = 'online';

    // act
    const element: HTMLElement = await render(format);

    // assert
    expect(element.querySelectorAll('uv-course-card')).toHaveLength(4);
    expect(element.querySelector('[role="status"]')?.textContent).toContain('4');
    expect(element.querySelector('.uv-chip--active')?.textContent).toBe('Online');
  });
});
