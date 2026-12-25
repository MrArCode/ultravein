import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
});
