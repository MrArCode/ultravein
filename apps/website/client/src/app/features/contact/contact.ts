import { Component, inject, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY, CompanyInfo } from '../../core/company';
import { PageMetaService } from '../../core/page-meta-service';
import { MailClient } from '../../core/mail-client';
import { buildMailto, formatFormLines } from '../../core/mailto';
import { FormValues, readSubmittedForm } from '../../shared/forms/submitted-form';
import { FormActions } from '../../shared/forms/form-actions';
import { FormField } from '../../shared/forms/form-field';
import { Icon } from '../../shared/icon';
import { NewTabLink } from '../../shared/new-tab-link';
import { PageHeader } from '../../shared/page-header/page-header';

@Component({
  selector: 'uv-contact',
  imports: [FormActions, FormField, Icon, NewTabLink, PageHeader, RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly mailClient: MailClient = inject(MailClient);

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

    this.mailClient.open(buildMailto(this.company.email, value('subject'), body));
    this.handedOver.set(true);
  }
}
