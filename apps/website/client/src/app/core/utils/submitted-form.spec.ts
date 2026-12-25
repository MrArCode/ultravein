import { FormValues, readSubmittedForm } from './submitted-form';

describe('readSubmittedForm', () => {
  let form: HTMLFormElement;

  beforeEach(() => {
    form = document.createElement('form');
    form.innerHTML = '<input name="name" required /><input name="city" required />';
    document.body.append(form);
  });

  afterEach(() => form.remove());

  function submit(): FormValues | null {
    let values: FormValues | null = null;
    form.addEventListener('submit', (submitted: SubmitEvent) => {
      values = readSubmittedForm(submitted);
    });
    form.dispatchEvent(new SubmitEvent('submit'));
    return values;
  }

  it('readSubmittedForm_WhenFieldIsEmpty_FocusesItAndReturnsNull', () => {
    // arrange
    form.querySelector<HTMLInputElement>('[name="name"]')!.value = 'Anna';

    // act
    const values: FormValues | null = submit();

    // assert
    expect(values).toBeNull();
    expect((document.activeElement as HTMLInputElement).name).toBe('city');
  });

  it('readSubmittedForm_WhenFormIsComplete_ReturnsItsValues', () => {
    // arrange
    form.querySelector<HTMLInputElement>('[name="name"]')!.value = 'Anna';
    form.querySelector<HTMLInputElement>('[name="city"]')!.value = 'Łódź';

    // act
    const values: FormValues | null = submit();

    // assert
    expect(values?.('city')).toBe('Łódź');
    expect(values?.('missing')).toBe('');
  });
});
