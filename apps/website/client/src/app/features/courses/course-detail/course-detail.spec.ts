import { registerLocaleData } from '@angular/common';
import localePl from '@angular/common/locales/pl';
import { LOCALE_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Clock } from '../../../core/services/clock';
import { CourseDetail } from './course-detail';

describe('CourseDetail', () => {
  beforeAll(() => {
    registerLocaleData(localePl);
  });

  async function renderFacts(slug: string): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [CourseDetail],
      providers: [
        provideRouter([]),
        { provide: LOCALE_ID, useValue: 'pl' },
        { provide: Clock, useValue: { today: () => '2026-12-25' } },
      ],
    }).compileComponents();
    const fixture: ComponentFixture<CourseDetail> = TestBed.createComponent(CourseDetail);
    fixture.componentRef.setInput('slug', slug);
    await fixture.whenStable();
    return (fixture.nativeElement as HTMLElement).querySelector('.facts') as HTMLElement;
  }

  it('render_WhenCourseHasTwoEditions_ShowsBothDates', async () => {
    // arrange
    const slug: string = 'iv-pro-kaniulacja-naczyn-obwodowych';

    // act
    const facts: HTMLElement = await renderFacts(slug);

    // assert
    expect(facts.textContent).toContain('17 kwietnia 2027');
    expect(facts.textContent).toContain('12 czerwca 2027');
  });

  it('render_WhenCourseIsHybrid_ShowsPlaceAndHoursOfEachDay', async () => {
    // arrange
    const slug: string = 'central-line-care';

    // act
    const facts: HTMLElement = await renderFacts(slug);

    // assert
    expect(facts.textContent).toContain('7–8 maja 2027');
    expect(facts.textContent).toContain('piątek, 9:00–14:00, on-line');
    expect(facts.textContent).toContain('sobota, 9:00–15:40, Warszawa');
  });

  it('render_WhenRecruitmentIsClosed_OffersInquiryInsteadOfRegistration', async () => {
    // arrange
    const slug: string = 'iv-steps';

    // act
    const facts: HTMLElement = await renderFacts(slug);

    // assert
    expect(facts.textContent).toContain('Nabór zakończony');
    expect(facts.querySelector('.facts__cta')?.getAttribute('href')).toBe(
      '/dla-placowek#zapytanie',
    );
  });
});
