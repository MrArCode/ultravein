import { render } from '../../../testing/render';
import { Contact } from './contact';

describe('Contact', () => {
  it('submitMessage_WhenFormIsComplete_AsksToSendThePreparedMessage', async () => {
    // arrange
    const element: HTMLElement = await render(Contact);
    const values: Readonly<Record<string, string>> = {
      name: 'Anna Testowa',
      email: 'anna@example.com',
      subject: 'Pytanie',
      message: 'Kiedy jest kurs?',
    };
    for (const [name, value] of Object.entries(values)) {
      element.querySelector<HTMLInputElement>(`[name="${name}"]`)!.value = value;
    }

    // act
    element.querySelector('form')!.dispatchEvent(new SubmitEvent('submit', { cancelable: true }));
    await vi.waitFor(() => {
      expect(element.querySelector('[role="status"] a')).not.toBeNull();
    });

    // assert
    expect(element.querySelector('[role="status"]')?.textContent).toContain(
      'Wyślij wiadomość w programie pocztowym.',
    );
  });
});
