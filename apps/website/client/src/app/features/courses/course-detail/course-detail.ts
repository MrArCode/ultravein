import { DatePipe } from '@angular/common';
import {
  Component,
  computed,
  effect,
  inject,
  input,
  InputSignal,
  RESPONSE_INIT,
  Signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  COURSE_AVAILABILITY_LABELS,
  COURSE_FORMAT_LABELS,
  COURSE_PLACE_LABELS,
  CourseAvailability,
  CourseEdition,
  CourseFormat,
  CourseProgram,
} from '../course';
import { CoursesService } from '../courses-service';
import { PageMetaService } from '../../../core/page-meta-service';
import { CoursePricePipe } from '../course-price-pipe';
import { EditionDatePipe } from '../edition-date';
import { COURSE_FORMAT_ICONS } from '../course-format-icons';
import { Icon, IconName } from '../../../shared/icon';
import { NewTabLink } from '../../../shared/new-tab-link';
import { PageHeader } from '../../../shared/page-header/page-header';
import { CourseAction } from './course-action/course-action';
import { CourseInstructors } from './course-instructors/course-instructors';

const NOT_FOUND_DESCRIPTION: string =
  'Kurs o tym adresie nie istnieje albo został usunięty z oferty.';

@Component({
  selector: 'uv-course-detail',
  imports: [
    CourseAction,
    CourseInstructors,
    CoursePricePipe,
    DatePipe,
    EditionDatePipe,
    Icon,
    NewTabLink,
    PageHeader,
    RouterLink,
  ],
  templateUrl: './course-detail.html',
  styleUrl: './course-detail.scss',
})
export class CourseDetail {
  /** Bound from the route parameter by the router. */
  readonly slug: InputSignal<string> = input.required<string>();

  private readonly courses: CoursesService = inject(CoursesService);
  private readonly pageMeta: PageMetaService = inject(PageMetaService);
  /** Response being prepared on the server; null in the browser. */
  private readonly responseInit: ResponseInit | null = inject(RESPONSE_INIT, { optional: true });

  protected readonly program: Signal<CourseProgram | undefined> = computed(() =>
    this.courses.getProgram(this.slug()),
  );

  protected readonly editions: Signal<readonly CourseEdition[]> = computed(() =>
    this.courses.getEditionsOf(this.slug()),
  );

  /** Every place where the course has a date; empty when there is none. */
  protected readonly places: Signal<string> = computed(() =>
    [...new Set(this.editions().map((edition: CourseEdition) => edition.location))].join(', '),
  );

  protected readonly availability: Signal<CourseAvailability> = computed(() => {
    const program: CourseProgram | undefined = this.program();
    return program === undefined ? 'planned' : this.courses.getAvailability(program);
  });

  /** Label of the link that leads from the banner to the panel with the facts. */
  protected readonly detailsLabel: Signal<string> = computed(() => {
    if (this.program()?.format === 'in-house') {
      return 'Warunki szkolenia';
    }
    return this.availability() === 'open' ? 'Szczegóły i zapisy' : 'Termin i cena';
  });

  protected readonly notFoundDescription: string = NOT_FOUND_DESCRIPTION;
  protected readonly formatLabels: Readonly<Record<CourseFormat, string>> = COURSE_FORMAT_LABELS;
  protected readonly placeLabels: Readonly<Record<CourseFormat, string>> = COURSE_PLACE_LABELS;
  protected readonly formatIcons: Readonly<Record<CourseFormat, IconName>> = COURSE_FORMAT_ICONS;
  protected readonly availabilityLabels: Readonly<Record<CourseAvailability, string>> =
    COURSE_AVAILABILITY_LABELS;

  constructor() {
    effect(() => {
      const program: CourseProgram | undefined = this.program();
      if (program !== undefined) {
        this.pageMeta.setDescription(program.summary);
        return;
      }
      this.pageMeta.setDescription(NOT_FOUND_DESCRIPTION);
      if (this.responseInit !== null) {
        this.responseInit.status = 404;
      }
    });
  }
}
