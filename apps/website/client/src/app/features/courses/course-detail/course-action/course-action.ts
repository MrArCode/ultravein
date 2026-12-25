import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CourseAvailability, CourseProgram } from '../../../../core/models/course';
import { buildNotifyMailto, buildWaitlistMailto } from '../../../../core/utils/course-mailto';
import { Icon } from '../../../../shared/ui/icon/icon';

/** The main action offered on a course page, depending on its availability. */
interface CallToAction {
  readonly label: string;
  readonly hint: string;
  /** External link (registration form or e-mail); null when the action is an internal route. */
  readonly href: string | null;
  readonly route: string | null;
  readonly fragment: string | null;
}

/** The button that leads to the registration, a notification or an inquiry about a course. */
@Component({
  selector: 'uv-course-action',
  imports: [Icon, RouterLink],
  templateUrl: './course-action.html',
  styleUrl: './course-action.scss',
})
export class CourseAction {
  readonly program: InputSignal<CourseProgram> = input.required<CourseProgram>();
  readonly availability: InputSignal<CourseAvailability> = input.required<CourseAvailability>();
  /** Whether to explain under the button what happens next. */
  readonly showHint: InputSignal<boolean> = input<boolean>(false);

  protected readonly callToAction: Signal<CallToAction> = computed(() =>
    buildCallToAction(this.program(), this.availability()),
  );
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
