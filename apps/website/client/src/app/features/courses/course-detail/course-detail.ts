import { DatePipe, NgTemplateOutlet } from '@angular/common';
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
} from '../../../core/models/course';
import { CoursesService } from '../../../core/services/courses.service';
import { PageMetaService } from '../../../core/services/page-meta.service';
import { buildNotifyMailto, buildWaitlistMailto } from '../../../core/utils/course-mailto';
import { CoursePricePipe } from '../../../core/utils/course-price';
import { EditionDatePipe } from '../../../core/utils/edition-date';
import { COURSE_FORMAT_ICONS } from '../../../shared/ui/icon/course-format-icons';
import { Icon, IconName } from '../../../shared/ui/icon/icon';
import { PageHeader } from '../../../shared/ui/page-header/page-header';
import { CourseInstructors } from './course-instructors/course-instructors';

/** The main action offered on a course page, depending on its availability. */
interface CallToAction {
  readonly label: string;
  readonly hint: string;
  /** External link (registration form or e-mail); null when the action is an internal route. */
  readonly href: string | null;
  readonly route: string | null;
  readonly fragment: string | null;
}

const NOT_FOUND_DESCRIPTION: string =
  'Kurs o tym adresie nie istnieje albo został usunięty z oferty.';

@Component({
  selector: 'uv-course-detail',
  imports: [
    CourseInstructors,
    CoursePricePipe,
    DatePipe,
    EditionDatePipe,
    Icon,
    NgTemplateOutlet,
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

  protected readonly availability: Signal<CourseAvailability> = computed(() => {
    const program: CourseProgram | undefined = this.program();
    return program === undefined ? 'planned' : this.courses.getAvailability(program);
  });

  protected readonly callToAction: Signal<CallToAction | null> = computed(() => {
    const program: CourseProgram | undefined = this.program();
    return program === undefined ? null : buildCallToAction(program, this.availability());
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

function buildCallToAction(program: CourseProgram, availability: CourseAvailability): CallToAction {
  switch (availability) {
    case 'open':
      return {
        label: 'Zapisz się na kurs',
        hint: 'Zapisy prowadzimy przez formularz zgłoszeniowy. Po wysłaniu zgłoszenia potwierdzimy miejsce mailowo.',
        href: program.registrationUrl,
        route: program.registrationUrl === null ? '/kontakt' : null,
        fragment: null,
      };
    case 'planned':
      return {
        label: 'Powiadom mnie o terminie',
        hint: 'Napisz do nas, a damy Ci znać, gdy ustalimy termin.',
        href: buildNotifyMailto(program),
        route: null,
        fragment: null,
      };
    case 'sold-out':
      return {
        label: 'Zapisz się na listę rezerwową',
        hint: 'Miejsca na najbliższy termin są wyczerpane. Napisz do nas, a odezwiemy się, gdy zwolni się miejsce.',
        href: buildWaitlistMailto(program),
        route: null,
        fragment: null,
      };
    case 'on-request':
      return program.registrationUrl === null
        ? {
            label: 'Zapytaj o szkolenie',
            hint: 'Termin, miejsce i warunki ustalamy indywidualnie z placówką.',
            href: null,
            route: '/dla-placowek',
            fragment: 'zapytanie',
          }
        : {
            label: 'Zgłoś placówkę do projektu',
            hint: 'Zgłoszenia placówek przyjmujemy przez formularz projektu.',
            href: program.registrationUrl,
            route: null,
            fragment: null,
          };
    case 'closed':
      return {
        label: 'Zapytaj o szkolenie',
        hint: 'Nabór placówek został zakończony. Napisz do nas, jeśli interesuje Cię szkolenie dla zespołu.',
        href: null,
        route: '/dla-placowek',
        fragment: 'zapytanie',
      };
  }
}
