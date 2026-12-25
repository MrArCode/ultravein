import { inject, Injectable } from '@angular/core';
import { COURSE_EDITIONS, COURSE_PROGRAMS } from '../data/courses.data';
import { AgendaItem, CourseAvailability, CourseEdition, CourseProgram } from '../models/course';
import { CourseFormatFilter, matchesCourseFormat } from '../utils/course-format-param';
import { getLastDate } from '../utils/edition-date';
import { Clock } from './clock';

/**
 * Access to the course catalog and calendar.
 * Backed by static data for now; the methods keep the same shape once the backend API exists.
 */
@Injectable({ providedIn: 'root' })
export class CoursesService {
  private readonly clock: Clock = inject(Clock);
  private readonly programs: readonly CourseProgram[] = COURSE_PROGRAMS;
  private readonly editions: readonly CourseEdition[] = COURSE_EDITIONS;

  getPrograms(): readonly CourseProgram[] {
    return this.programs;
  }

  getProgram(slug: string): CourseProgram | undefined {
    return this.programs.find((program: CourseProgram) => program.slug === slug);
  }

  /** Courses of a format: first those with a date, the nearest one on top, then the others. */
  getProgramsByFormat(format: CourseFormatFilter | null): readonly CourseProgram[] {
    return this.sortByNextDate(
      this.programs.filter((program: CourseProgram) => matchesCourseFormat(program.format, format)),
    );
  }

  /** Courses of a format without those whose recruitment has ended. */
  getOfferedPrograms(format: CourseFormatFilter): readonly CourseProgram[] {
    return this.getProgramsByFormat(format).filter(
      (program: CourseProgram) => program.availability !== 'closed',
    );
  }

  /** Editions that are not over yet, joined with their courses, earliest first. */
  getAgenda(format: CourseFormatFilter | null = null): readonly AgendaItem[] {
    const items: AgendaItem[] = [];
    for (const edition of this.getUpcomingEditions()) {
      const program: CourseProgram | undefined = this.getProgram(edition.courseSlug);
      if (program !== undefined && matchesCourseFormat(program.format, format)) {
        items.push({ edition, program });
      }
    }
    return items;
  }

  getUpcoming(limit: number): readonly AgendaItem[] {
    return this.getAgenda().slice(0, limit);
  }

  /** Upcoming editions of one course, earliest first. */
  getEditionsOf(slug: string): readonly CourseEdition[] {
    return this.getUpcomingEditions().filter(
      (edition: CourseEdition) => edition.courseSlug === slug,
    );
  }

  /** Public courses that have no upcoming edition. */
  getProgramsAwaitingDate(format: CourseFormatFilter | null = null): readonly CourseProgram[] {
    const scheduled: Set<string> = new Set(
      this.getUpcomingEditions().map((edition: CourseEdition) => edition.courseSlug),
    );
    return this.programs.filter(
      (program: CourseProgram) =>
        program.format !== 'in-house' &&
        matchesCourseFormat(program.format, format) &&
        !scheduled.has(program.slug),
    );
  }

  getProgramsTaughtBy(instructorName: string): readonly CourseProgram[] {
    return this.sortByNextDate(
      this.programs.filter((program: CourseProgram) =>
        program.instructors.includes(instructorName),
      ),
    );
  }

  /** Availability as it should be shown: an open course whose editions have all passed is only planned. */
  getAvailability(program: CourseProgram): CourseAvailability {
    if (program.availability === 'open' && this.getEditionsOf(program.slug).length === 0) {
      return 'planned';
    }
    return program.availability;
  }

  /** Courses with a date first, the nearest one on top; the others keep their order. */
  private sortByNextDate(programs: readonly CourseProgram[]): readonly CourseProgram[] {
    const nextDate: (program: CourseProgram) => string = (program: CourseProgram): string =>
      this.getEditionsOf(program.slug)[0]?.date ?? '9999';
    return [...programs].sort((a: CourseProgram, b: CourseProgram) =>
      nextDate(a).localeCompare(nextDate(b)),
    );
  }

  private getUpcomingEditions(): CourseEdition[] {
    const today: string = this.clock.today();
    return this.editions
      .filter((edition: CourseEdition) => getLastDate(edition) >= today)
      .sort((a: CourseEdition, b: CourseEdition) => a.date.localeCompare(b.date));
  }
}
