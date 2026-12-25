import { Component, inject, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY, CompanyInfo } from '../../core/data/company.data';
import { PageMetaService } from '../../core/services/page-meta.service';
import { buildMailto, formatFormLines } from '../../core/utils/mailto';
import { FormValues, readSubmittedForm } from '../../core/utils/submitted-form';
import { FormActions } from '../../shared/ui/form-actions/form-actions';
import { FormField } from '../../shared/ui/form-field/form-field';
import { Icon } from '../../shared/ui/icon/icon';
import { NewTabLink } from '../../shared/ui/new-tab-link/new-tab-link';
import { PageHeader } from '../../shared/ui/page-header/page-header';

@Component({
  selector: 'uv-contact',
  imports: [FormActions, FormField, Icon, NewTabLink, PageHeader, RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly company: CompanyInfo = COMPANY;

  /** True after the form handed the message over to the e-mail client. */
  protected readonly handedOver: WritableSignal<boolean> = signal(false);

  constructor() {
    inject(PageMetaService).setDescription(
      'Kontakt z UltraVein: telefon, e-mail i adres. Zapytaj o kursy, terminy, faktury dla pracodawcy albo szkolenie w Twojej placówce.',
    );
  }

  protected submitMessage(event: SubmitEvent): void {
    const value: FormValues | null = readSubmittedForm(event);
    if (value === null) {
      return;
    }

    const body: string = formatFormLines([
      ['Imię i nazwisko', value('name')],
      ['E-mail', value('email')],
      ['Wiadomość', value('message')],
    ]);

    window.location.href = buildMailto(
      this.company.email,
      value('subject') || 'Wiadomość ze strony',
      body,
    );
    this.handedOver.set(true);
  }
}
