import { MailClient } from '../../core/mail-client';
import { render } from '../../../testing/render';
import { Contact } from './contact';

describe('Contact', () => {
  function fillIn(element: HTMLElement, values: Readonly<Record<string, string>>): void {
    for (const [name, value] of Object.entries(values)) {
      element.querySelector<HTMLInputElement>(`[name="${name}"]`)!.value = value;
    }
  }

  function send(element: HTMLElement): void {
    element.querySelector('form')!.dispatchEvent(new SubmitEvent('submit'));
  }

  const complete: Readonly<Record<string, string>> = {
    name: 'Anna Testowa',
    email: 'anna@example.com',
    subject: ' Pytanie o kurs ',
    message: 'Kiedy jest kurs?',
  };

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('submitMessage_WhenFormIsComplete_OpensTheMessageWithAllAnswers', async () => {
    // arrange
    const open: ReturnType<typeof vi.fn> = vi
      .spyOn(MailClient.prototype, 'open')
      .mockImplementation(() => undefined);
    const element: HTMLElement = await render(Contact);
    fillIn(element, complete);

    // act
    send(element);
    const mail: URL = new URL(open.mock.calls[0][0]);

    // assert
    expect(mail.pathname).toBe('ultravein@ultravein.pl');
    expect(mail.searchParams.get('subject')).toBe('Pytanie o kurs');
    expect(mail.searchParams.get('body')).toBe(
      'Imię i nazwisko: Anna Testowa\nE-mail: anna@example.com\nWiadomość: Kiedy jest kurs?',
    );
  });

  it('submitMessage_WhenAFieldHoldsOnlySpaces_AsksForItInsteadOfPreparingTheMessage', async () => {
    // arrange
    const open: ReturnType<typeof vi.fn> = vi
      .spyOn(MailClient.prototype, 'open')
      .mockImplementation(() => undefined);
    const element: HTMLElement = await render(Contact);
    fillIn(element, { ...complete, message: '   ' });

    // act
    send(element);

    // assert
    expect(open).not.toHaveBeenCalled();
    expect(element.querySelector('#message')?.getAttribute('aria-invalid')).toBe('true');
    expect(element.querySelector('#name')?.getAttribute('aria-invalid')).toBe('false');
  });

  it('submitMessage_WhenTheTextIsChangedAfterwards_OffersToPrepareItAgain', async () => {
    // arrange
    vi.spyOn(MailClient.prototype, 'open').mockImplementation(() => undefined);
    const element: HTMLElement = await render(Contact);
    const status: Element = element.querySelector('[role="status"]')!;
    fillIn(element, complete);
    send(element);
    await vi.waitFor(() => {
      expect(status.textContent).toContain('Wyślij wiadomość w programie pocztowym.');
    });

    // act
    element.querySelector('#message')!.dispatchEvent(new InputEvent('input', { bubbles: true }));

    // assert
    await vi.waitFor(() => {
      expect(status.textContent).toContain('Formularz przygotuje wiadomość');
    });
  });
});
