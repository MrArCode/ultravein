import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MailClient } from '../../core/mail-client';
import { Institutions } from './institutions';

describe('Institutions', () => {
  async function render(): Promise<HTMLElement> {
    TestBed.configureTestingModule({ imports: [Institutions], providers: [provideRouter([])] });
    const fixture: ComponentFixture<Institutions> = TestBed.createComponent(Institutions);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('render_WhenInquiryIsNotFilledIn_HasNoTopicChosen', async () => {
    // arrange
    const closedProgram: string = 'IV Steps';

    // act
    const element: HTMLElement = await render();
    const topic: HTMLSelectElement = element.querySelector('select')!;

    // assert
    expect(topic.value).toBe('');
    expect(topic.textContent).not.toContain(closedProgram);
  });

  it('submitInquiry_WhenRequiredFieldsAreEmpty_FocusesTheFirstOneAndPreparesNothing', async () => {
    // arrange
    const element: HTMLElement = await render();
    document.body.append(element);

    // act
    element.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    const focused: Element | null = document.activeElement;
    const status: string = element.querySelector('[role="status"]')?.textContent ?? '';
    element.remove();

    // assert
    expect(focused?.id).toBe('institution');
    expect(status).toContain('Formularz przygotuje wiadomość');
  });

  it('render_WhenFieldCanBeWrong_DescribesTheErrorNextToIt', async () => {
    // arrange
    const required: string = 'input[required]';

    // act
    const element: HTMLElement = await render();
    const fields: HTMLInputElement[] = Array.from(element.querySelectorAll(required));

    // assert
    expect(fields).toHaveLength(4);
    for (const field of fields) {
      const error: Element | null = element.querySelector(
        `#${field.getAttribute('aria-describedby')}`,
      );
      expect(error?.textContent).toContain('Podaj');
    }
  });

  it('submitInquiry_WhenRequiredFieldsAreFilledIn_PutsTheAnswersInTheMessage', async () => {
    // arrange
    const open: ReturnType<typeof vi.fn> = vi
      .spyOn(MailClient.prototype, 'open')
      .mockImplementation(() => undefined);
    const element: HTMLElement = await render();
    const values: Readonly<Record<string, string>> = {
      institution: 'Szpital Testowy',
      city: 'Łódź',
      contact: 'Jan Testowy',
      email: 'jan@example.com',
      participants: '12',
    };
    for (const [name, value] of Object.entries(values)) {
      element.querySelector<HTMLInputElement>(`[name="${name}"]`)!.value = value;
    }

    // act
    element.querySelector('form')!.dispatchEvent(new SubmitEvent('submit'));
    const mail: URL = new URL(open.mock.calls[0][0]);
    vi.restoreAllMocks();

    // assert
    expect(mail.searchParams.get('subject')).toBe(
      'Zapytanie o szkolenie w placówce: Szpital Testowy',
    );
    expect(mail.searchParams.get('body')).toBe(
      'Placówka: Szpital Testowy\nMiasto: Łódź\nOsoba kontaktowa: Jan Testowy\nE-mail: jan@example.com\nLiczba uczestników: 12',
    );
  });
});
