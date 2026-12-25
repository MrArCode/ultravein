import { Component, inject, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY, CompanyInfo } from '../../core/data/company.data';
import { CourseProgram } from '../../core/models/course';
import { CoursesService } from '../../core/services/courses.service';
import { PageMetaService } from '../../core/services/page-meta.service';
import { buildMailto, formatFormLines } from '../../core/utils/mailto';
import { FormValues, readSubmittedForm } from '../../core/utils/submitted-form';
import { CourseCard } from '../../shared/ui/course-card/course-card';
import { FormActions } from '../../shared/ui/form-actions/form-actions';
import { FormField } from '../../shared/ui/form-field/form-field';
import { Icon } from '../../shared/ui/icon/icon';
import { PageHeader } from '../../shared/ui/page-header/page-header';
import { TrainingPlaces } from '../../shared/ui/training-places/training-places';

/** One step of ordering an in-house training. */
interface Step {
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'uv-institutions',
  imports: [CourseCard, FormActions, FormField, Icon, PageHeader, RouterLink, TrainingPlaces],
  templateUrl: './institutions.html',
  styleUrl: './institutions.scss',
})
export class Institutions {
  private readonly courses: CoursesService = inject(CoursesService);

  protected readonly company: CompanyInfo = COMPANY;
  protected readonly programs: readonly CourseProgram[] =
    this.courses.getProgramsByFormat('in-house');
  /** Programs that can be chosen in the inquiry form. */
  protected readonly openPrograms: readonly CourseProgram[] =
    this.courses.getOfferedPrograms('in-house');

  protected readonly steps: readonly Step[] = [
    {
      title: 'Napisz, czego potrzebuje zespół',
      description:
        'Podaj liczbę osób, najważniejsze tematy i orientacyjny termin. Wystarczy krótka wiadomość.',
    },
    {
      title: 'Przygotujemy program i wycenę',
      description:
        'Dopasujemy zakres do realiów oddziału: od podstaw kaniulacji po cewniki pośrednie i organizację zespołu dostępów naczyniowych.',
    },
    {
      title: 'Przyjedziemy ze sprzętem',
      description:
        'Zapewniamy fantomy naczyniowe, aparaty USG i sprzęt jednorazowy. Uczestnicy otrzymują certyfikat uczestnictwa.',
    },
  ];

  /** True after the form handed the message over to the e-mail client. */
  protected readonly handedOver: WritableSignal<boolean> = signal(false);

  constructor() {
    inject(PageMetaService).setDescription(
      'Szkolenia zamknięte dla szpitali i placówek medycznych: cewniki pośrednie i kaniulacja pod kontrolą USG. Przyjeżdżamy ze sprzętem i fantomami.',
    );
  }

  protected submitInquiry(event: SubmitEvent): void {
    const value: FormValues | null = readSubmittedForm(event);
    if (value === null) {
      return;
    }

    const body: string = formatFormLines([
      ['Placówka', value('institution')],
      ['Miasto', value('city')],
      ['Osoba kontaktowa', value('contact')],
      ['E-mail', value('email')],
      ['Telefon', value('phone')],
      ['Liczba uczestników', value('participants')],
      ['Temat szkolenia', value('topic')],
      ['Wiadomość', value('message')],
    ]);

    window.location.href = buildMailto(
      this.company.email,
      `Zapytanie o szkolenie w placówce: ${value('institution')}`,
      body,
    );
    this.handedOver.set(true);
  }
}
