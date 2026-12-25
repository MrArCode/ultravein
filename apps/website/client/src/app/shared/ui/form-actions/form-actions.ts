import { Component, input, InputSignal } from '@angular/core';
import { COMPANY, CompanyInfo } from '../../../core/data/company.data';
import { Icon } from '../icon/icon';

/** The end of a form: the button and a note about what happens with the message. */
@Component({
  selector: 'uv-form-actions',
  imports: [Icon],
  host: { class: 'uv-form__actions' },
  templateUrl: './form-actions.html',
})
export class FormActions {
  /** What the form prepares, in the accusative: "Przygotuj wiadomość". */
  readonly message: InputSignal<string> = input.required<string>();
  /** True after the form handed the message over to the e-mail client. */
  readonly handedOver: InputSignal<boolean> = input.required<boolean>();

  protected readonly company: CompanyInfo = COMPANY;
}
