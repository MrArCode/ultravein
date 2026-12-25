import { registerLocaleData } from '@angular/common';
import localePl from '@angular/common/locales/pl';
import { LOCALE_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Clock } from '../../core/services/clock';
import { Schedule } from './schedule';

describe('Schedule', () => {
  beforeAll(() => {
    registerLocaleData(localePl);
  });

  async function render(
    format: string | undefined,
    today: string = '2026-12-25',
  ): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [Schedule],
      providers: [
        provideRouter([]),
        { provide: LOCALE_ID, useValue: 'pl' },
        { provide: Clock, useValue: { today: () => today } },
      ],
    }).compileComponents();
    const fixture: ComponentFixture<Schedule> = TestBed.createComponent(Schedule);
    fixture.componentRef.setInput('forma', format);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('render_WhenFilterIsNotSet_ShowsAllDatesAndAllCoursesAwaitingDate', async () => {
    // arrange
    const format: undefined = undefined;

    // act
    const element: HTMLElement = await render(format);

    // assert
    expect(element.querySelectorAll('.row')).toHaveLength(4);
    expect(element.querySelectorAll('.awaiting__row')).toHaveLength(6);
    expect(element.querySelector('.schedule__empty')).toBeNull();
  });

  it('render_WhenFormatHasNoChipInTheSchedule_ShowsAllDates', async () => {
    // arrange
    const format: string = 'w-placowce';

    // act
    const element: HTMLElement = await render(format);

    // assert
    expect(element.querySelector('.uv-chip--active')?.textContent).toBe('Wszystkie');
    expect(element.querySelectorAll('.row')).toHaveLength(4);
  });

  it('render_WhenAllDatesHavePassed_OmitsTheLinkToAllDates', async () => {
    // arrange
    const today: string = '2027-07-01';

    // act
    const element: HTMLElement = await render(undefined, today);
    const empty: Element | null = element.querySelector('.schedule__empty');

    // assert
    expect(empty?.textContent).toContain('Nie ma teraz zaplanowanych terminów.');
    expect(empty?.querySelector('a')).toBeNull();
  });

  it('render_WhenFormatHasNoDates_PointsToItsCoursesAwaitingDate', async () => {
    // arrange
    const format: string = 'online';

    // act
    const element: HTMLElement = await render(format);
    const places: string[] = Array.from(
      element.querySelectorAll('.awaiting__meta'),
      (place: Element) => place.textContent,
    );

    // assert
    expect(element.querySelector('.schedule__empty')?.textContent).toContain('czekają na termin');
    expect(places).toHaveLength(4);
    expect(places.every((place: string) => place.includes('Online'))).toBe(true);
  });
});
