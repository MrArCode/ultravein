/** Value of a form field by its name; an empty text when the field is empty or missing. */
export type FormValues = (name: string) => string;

/**
 * Reads a submitted form. Returns its values, or null when a field is wrong; the first wrong field
 * then has the focus. The form needs method="dialog", which keeps the page open: preventDefault()
 * would throw when Angular replays a submit made before the scripts were ready.
 */
export function readSubmittedForm(event: SubmitEvent): FormValues | null {
  const form: HTMLFormElement = event.target as HTMLFormElement;
  if (focusFirstInvalid(form)) {
    return null;
  }

  const data: FormData = new FormData(form);
  return (name: string): string => String(data.get(name) ?? '');
}

/**
 * Moves the focus to the first field that is empty or wrong. Returns false when there is none,
 * so the form can be handled. The messages under the fields are shown by the stylesheet.
 */
function focusFirstInvalid(form: HTMLFormElement): boolean {
  if (form.checkValidity()) {
    return false;
  }
  form.querySelector<HTMLElement>('input:invalid, select:invalid, textarea:invalid')?.focus();
  return true;
}
