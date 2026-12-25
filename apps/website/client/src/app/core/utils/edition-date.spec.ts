import { registerLocaleData } from '@angular/common';
import localePl from '@angular/common/locales/pl';
import { CourseEdition } from '../models/course';
import { formatEditionDate, formatEditionDays } from './edition-date';

function createEdition(firstDate: string, lastDate: string | null): CourseEdition {
  const edition: CourseEdition = {
    id: 'edition',
    courseSlug: 'course',
    date: firstDate,
    timeRange: '9:00–16:00',
    location: 'Warszawa',
  };
  if (lastDate === null) {
    return edition;
  }
  return {
    ...edition,
    days: [
      { date: firstDate, timeRange: '9:00–14:00', location: 'on-line' },
      { date: lastDate, timeRange: '9:00–15:40', location: 'Warszawa' },
    ],
  };
}

describe('formatEditionDate', () => {
  beforeAll(() => {
    registerLocaleData(localePl);
  });

  it('formatEditionDate_WhenEditionTakesOneDay_ReturnsThatDate', () => {
    // arrange
    const edition: CourseEdition = createEdition('2027-04-17', null);

    // act
    const text: string = formatEditionDate(edition, 'pl');

    // assert
    expect(text).toBe('17 kwietnia 2027');
  });

  it('formatEditionDate_WhenDaysShareMonth_ReturnsOneMonthName', () => {
    // arrange
    const edition: CourseEdition = createEdition('2027-05-07', '2027-05-08');

    // act
    const text: string = formatEditionDate(edition, 'pl');

    // assert
    expect(text).toBe('7–8 maja 2027');
  });

  it('formatEditionDate_WhenDaysCrossMonths_ReturnsBothMonthNames', () => {
    // arrange
    const edition: CourseEdition = createEdition('2027-04-30', '2027-05-01');

    // act
    const text: string = formatEditionDate(edition, 'pl');

    // assert
    expect(text).toBe('30 kwietnia – 1 maja 2027');
  });

  it('formatEditionDays_WhenDaysCrossMonths_ReturnsFirstDay', () => {
    // arrange
    const edition: CourseEdition = createEdition('2027-04-30', '2027-05-01');

    // act
    const text: string = formatEditionDays(edition, 'pl');

    // assert
    expect(text).toBe('30');
  });

  it('formatEditionDays_WhenEditionTakesTwoDays_ReturnsRangeOfDayNumbers', () => {
    // arrange
    const edition: CourseEdition = createEdition('2027-05-07', '2027-05-08');

    // act
    const text: string = formatEditionDays(edition, 'pl');

    // assert
    expect(text).toBe('7–8');
  });
});
