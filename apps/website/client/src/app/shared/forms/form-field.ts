import { Component, input, InputSignal } from '@angular/core';

/**
 * Label and error message around a native form control. The control stays in the page and refers
 * to the message with aria-describedby="<controlId>-error".
 */
@Component({
  selector: 'uv-form-field',
  host: { class: 'uv-field', '(input)': 'updateValidity($event)' },
  template: `
    <label [attr.for]="controlId()">{{ label() }}</label>
    <ng-content />
    @if (error(); as text) {
      <p class="uv-field__error" [id]="controlId() + '-error'">
        <span>{{ text }}</span>
      </p>
    }
  `,
})
export class FormField {
  readonly controlId: InputSignal<string> = input.required<string>();
  readonly label: InputSignal<string> = input.required<string>();
  /** Shown when the visitor leaves the field empty or fills it in wrong. */
  readonly error: InputSignal<string | null> = input<string | null>(null);

  /** A field marked as wrong when the form was sent loses the mark as soon as it is corrected. */
  protected updateValidity(event: Event): void {
    const control: HTMLInputElement = event.target as HTMLInputElement;
    if (control.hasAttribute('aria-invalid')) {
      control.setAttribute('aria-invalid', String(!control.validity.valid));
    }
  }
}
