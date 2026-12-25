import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormActions } from './form-actions';

describe('FormActions', () => {
  async function render(handedOver: boolean): Promise<HTMLElement> {
    const fixture: ComponentFixture<FormActions> = TestBed.createComponent(FormActions);
    fixture.componentRef.setInput('message', 'zapytanie');
    fixture.componentRef.setInput('handedOver', handedOver);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('render_WhenFormIsNotSentYet_SaysThatItOpensTheMailProgram', async () => {
    // arrange
    const handedOver: boolean = false;

    // act
    const element: HTMLElement = await render(handedOver);

    // assert
    expect(element.querySelector('button')?.textContent).toContain('Przygotuj zapytanie');
    expect(element.querySelector('[role="status"]')?.textContent.trim()).toBe(
      'Formularz przygotuje wiadomość w Twoim programie pocztowym.',
    );
  });

  it('render_WhenMessageIsHandedOver_AsksToSendItAndGivesTheAddress', async () => {
    // arrange
    const handedOver: boolean = true;

    // act
    const element: HTMLElement = await render(handedOver);
    const status: Element | null = element.querySelector('[role="status"]');

    // assert
    expect(status?.textContent).toContain('Wyślij zapytanie w programie pocztowym.');
    expect(status?.querySelector('a')?.getAttribute('href')).toContain('mailto:');
  });
});
