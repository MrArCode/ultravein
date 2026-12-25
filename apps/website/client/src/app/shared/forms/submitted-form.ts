/** Value of a form field by its name; an empty text when the field is empty or missing. */
export type FormValues = (name: string) => string;

/**
 * Reads a submitted form. Returns its values, or null when a field is wrong; the first wrong field
 * then has the focus. The form needs method="dialog", which keeps the page open: preventDefault()
 * would throw when Angular replays a submit made before the scripts were ready.
 */
export function readSubmittedForm(event: SubmitEvent): FormValues | null {
  const form: HTMLFormElement = event.target as HTMLFormElement;
  trimTexts(form);
  if (focusFirstInvalid(form)) {
    return null;
  }

  const data: FormData = new FormData(form);
  return (name: string): string => String(data.get(name) ?? '');
}

/** A field with spaces only counts as empty. Numbers are left out: they cannot hold spaces. */
function trimTexts(form: HTMLFormElement): void {
  const fields: NodeListOf<HTMLInputElement | HTMLTextAreaElement> = form.querySelectorAll(
    'input:not([type="number"]), textarea',
  );
  for (const field of fields) {
    field.value = field.value.trim();
  }
}

/**
 * Moves the focus to the first field that is empty or wrong. Returns false when there is none,
 * so the form can be handled. The messages under the fields are shown by the stylesheet, and
 * aria-invalid tells screen readers which fields they belong to.
 */
function focusFirstInvalid(form: HTMLFormElement): boolean {
  const fields: NodeListOf<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement> =
    form.querySelectorAll('input, select, textarea');
  for (const field of fields) {
    field.setAttribute('aria-invalid', String(!field.validity.valid));
  }
  if (form.checkValidity()) {
    return false;
  }
  form.querySelector<HTMLElement>('input:invalid, select:invalid, textarea:invalid')?.focus();
  return true;
}
