import { formatDate } from '@angular/common';
import { inject, LOCALE_ID, Pipe, PipeTransform } from '@angular/core';
import { CourseDay, CourseEdition } from '../models/course';

/** Last day of an edition; the same as its date when the course takes one day. */
export function getLastDate(edition: CourseEdition): string {
  const days: readonly CourseDay[] = edition.days ?? [];
  return days.length === 0 ? edition.date : days[days.length - 1].date;
}

/** Whether an edition takes several days of the same month, so its days can be shown as a range. */
function isRangeWithinMonth(edition: CourseEdition): boolean {
  const lastDate: string = getLastDate(edition);
  return lastDate !== edition.date && lastDate.slice(0, 7) === edition.date.slice(0, 7);
}

/** Full date of an edition, e.g. "17 kwietnia 2027" or "7–8 maja 2027". */
export function formatEditionDate(edition: CourseEdition, locale: string): string {
  const lastDate: string = getLastDate(edition);
  const end: string = formatDate(lastDate, 'd MMMM y', locale);
  if (lastDate === edition.date) {
    return end;
  }
  return isRangeWithinMonth(edition)
    ? `${formatDate(edition.date, 'd', locale)}–${end}`
    : `${formatDate(edition.date, 'd MMMM', locale)} – ${end}`;
}

/**
 * Day numbers of an edition for calendar rows, e.g. "17" or "7–8". Rows show the month of the first
 * day only, so an edition that crosses months is represented by its first day.
 */
export function formatEditionDays(edition: CourseEdition, locale: string): string {
  return isRangeWithinMonth(edition)
    ? `${formatDate(edition.date, 'd', locale)}–${formatDate(getLastDate(edition), 'd', locale)}`
    : formatDate(edition.date, 'dd', locale);
}

@Pipe({ name: 'editionDate' })
export class EditionDatePipe implements PipeTransform {
  private readonly locale: string = inject(LOCALE_ID);

  transform(edition: CourseEdition): string {
    return formatEditionDate(edition, this.locale);
  }
}

@Pipe({ name: 'editionDays' })
export class EditionDaysPipe implements PipeTransform {
  private readonly locale: string = inject(LOCALE_ID);

  transform(edition: CourseEdition): string {
    return formatEditionDays(edition, this.locale);
  }
}
