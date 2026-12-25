import { Component, computed, inject, input, InputSignal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  AgendaItem,
  COURSE_FORMAT_LABELS,
  COURSE_PLACE_LABELS,
  CourseProgram,
} from '../../core/models/course';
import { CoursesService } from '../../core/services/courses.service';
import { PageMetaService } from '../../core/services/page-meta.service';
import {
  CourseFormatFilter,
  matchesCourseFormat,
  parseCourseFormatParam,
} from '../../core/utils/course-format-param';
import { buildNotifyMailto } from '../../core/utils/course-mailto';
import { CourseAgenda } from '../../shared/ui/course-agenda/course-agenda';
import { FormatFilter } from '../../shared/ui/format-filter/format-filter';
import { PageHeader } from '../../shared/ui/page-header/page-header';

/** A course without a scheduled date, with a link to ask about the next edition. */
interface AwaitingCourse {
  readonly program: CourseProgram;
  readonly place: string;
  readonly notifyHref: string;
}

@Component({
  selector: 'uv-schedule',
  imports: [CourseAgenda, FormatFilter, PageHeader, RouterLink],
  templateUrl: './schedule.html',
  styleUrl: './schedule.scss',
})
export class Schedule {
  /** Bound from the "forma" query parameter by the router. */
  readonly forma: InputSignal<string | undefined> = input<string | undefined>();

  private readonly courses: CoursesService = inject(CoursesService);

  protected readonly formats: readonly CourseFormatFilter[] = ['stationary', 'online'];

  /** The chosen format; null also for a format that has no chip here. */
  protected readonly activeFormat: Signal<CourseFormatFilter | null> = computed(() => {
    const format: CourseFormatFilter | null = parseCourseFormatParam(this.forma());
    return format !== null && this.formats.includes(format) ? format : null;
  });

  protected readonly items: Signal<readonly AgendaItem[]> = computed(() => {
    const format: CourseFormatFilter | null = this.activeFormat();
    return this.courses
      .getAgenda()
      .filter((item: AgendaItem) => matchesCourseFormat(item.program.format, format));
  });

  protected readonly awaiting: Signal<readonly AwaitingCourse[]> = computed(() =>
    this.courses
      .getProgramsAwaitingDate()
      .filter((program: CourseProgram) => matchesCourseFormat(program.format, this.activeFormat()))
      .map((program: CourseProgram): AwaitingCourse => ({
        program,
        place:
          program.format === 'online'
            ? COURSE_FORMAT_LABELS.online
            : `${COURSE_FORMAT_LABELS[program.format]}, ${COURSE_PLACE_LABELS[program.format]}`,
        notifyHref: buildNotifyMailto(program),
      })),
  );

  constructor() {
    inject(PageMetaService).setDescription(
      'Terminy najbliższych kursów UltraVein: szkolenia stacjonarne w Warszawie i kursy online na żywo z dostępu naczyniowego i terapii infuzyjnej.',
    );
  }
}
