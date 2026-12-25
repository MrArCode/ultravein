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
  COURSE_FORMAT_PARAMS,
  CourseFormatFilter,
  matchesCourseFormat,
  parseCourseFormatParam,
} from '../../core/utils/course-format-param';
import { buildNotifyMailto } from '../../core/utils/course-mailto';
import { CourseAgenda } from '../../shared/ui/course-agenda/course-agenda';
import { PageHeader } from '../../shared/ui/page-header/page-header';

/** A filter chip above the calendar; the param is the value of the "forma" query parameter. */
interface FormatFilter {
  readonly label: string;
  readonly param: string | null;
  readonly format: CourseFormatFilter | null;
}

/** A course without a scheduled date, with a link to ask about the next edition. */
interface AwaitingCourse {
  readonly program: CourseProgram;
  readonly place: string;
  readonly notifyHref: string;
}

@Component({
  selector: 'uv-schedule',
  imports: [CourseAgenda, PageHeader, RouterLink],
  templateUrl: './schedule.html',
  styleUrl: './schedule.scss',
})
export class Schedule {
  /** Bound from the "forma" query parameter by the router. */
  readonly forma: InputSignal<string | undefined> = input<string | undefined>();

  private readonly courses: CoursesService = inject(CoursesService);

  protected readonly filters: readonly FormatFilter[] = [
    { label: 'Wszystkie', param: null, format: null },
    { label: 'Stacjonarne', param: COURSE_FORMAT_PARAMS.stationary, format: 'stationary' },
    { label: 'Online', param: COURSE_FORMAT_PARAMS.online, format: 'online' },
  ];

  protected readonly activeFilter: Signal<FormatFilter> = computed(() => {
    const format: CourseFormatFilter | null = parseCourseFormatParam(this.forma());
    return this.filters.find((filter: FormatFilter) => filter.format === format) ?? this.filters[0];
  });

  protected readonly items: Signal<readonly AgendaItem[]> = computed(() => {
    const format: CourseFormatFilter | null = this.activeFilter().format;
    return this.courses
      .getAgenda()
      .filter((item: AgendaItem) => matchesCourseFormat(item.program.format, format));
  });

  protected readonly awaiting: Signal<readonly AwaitingCourse[]> = computed(() =>
    this.courses
      .getProgramsAwaitingDate()
      .filter((program: CourseProgram) =>
        matchesCourseFormat(program.format, this.activeFilter().format),
      )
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
