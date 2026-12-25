/**
 * Moves the focus to the first field that is empty or wrong. Returns false when there is none,
 * so the form can be handled. The messages under the fields are shown by the stylesheet.
 */
export function focusFirstInvalid(form: HTMLFormElement): boolean {
  if (form.checkValidity()) {
    return false;
  }
  form.querySelector<HTMLElement>('input:invalid, select:invalid, textarea:invalid')?.focus();
  return true;
}
