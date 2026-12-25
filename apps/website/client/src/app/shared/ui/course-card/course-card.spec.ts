import { registerLocaleData } from '@angular/common';
import localePl from '@angular/common/locales/pl';
import { LOCALE_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Clock } from '../../../core/services/clock';
import { CoursesService } from '../../../core/services/courses.service';
import { CourseCard } from './course-card';

describe('CourseCard', () => {
  beforeAll(() => {
    registerLocaleData(localePl);
  });

  async function render(slug: string, today: string): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [CourseCard],
      providers: [
        provideRouter([]),
        { provide: LOCALE_ID, useValue: 'pl' },
        { provide: Clock, useValue: { today: () => today } },
      ],
    }).compileComponents();
    const fixture: ComponentFixture<CourseCard> = TestBed.createComponent(CourseCard);
    fixture.componentRef.setInput('program', TestBed.inject(CoursesService).getProgram(slug));
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('render_WhenMultipleEditionsRemain_LinksToCourseAndShowsNearestDate', async () => {
    // arrange
    const slug: string = 'iv-pro-kaniulacja-naczyn-obwodowych';

    // act
    const card: HTMLElement = await render(slug, '2026-12-17');

    // assert
    expect(card.querySelector('a')?.getAttribute('href')).toBe('/kursy/' + slug);
    expect(card.querySelector('time')?.dateTime).toBe('2027-04-17');
    expect(card.querySelector('time')?.textContent).toContain('17 kwietnia 2027');
    expect(card.querySelector('.card__status')?.textContent).toContain('Zapisy otwarte');
  });

  it('render_WhenLastEditionHasPassed_OmitsTheDateAndShowsPlannedStatus', async () => {
    // arrange
    const slug: string = 'iv-pro-kaniulacja-naczyn-obwodowych';

    // act
    const card: HTMLElement = await render(slug, '2027-07-01');

    // assert
    expect(card.querySelector('time')).toBeNull();
    expect(card.querySelector('.card__status')?.textContent).toContain('Termin do ustalenia');
  });

  it('render_WhenCourseIsOnRequest_DisplaysIndividualPricing', async () => {
    // arrange
    const slug: string = 'midline-basic-w-placowce';

    // act
    const card: HTMLElement = await render(slug, '2026-12-17');

    // assert
    expect(card.querySelector('time')).toBeNull();
    expect(card.querySelector('.card__price')?.textContent).toContain('Wycena indywidualna');
    expect(card.querySelector('.card__status')?.textContent).toContain('Na zamówienie');
  });
});
