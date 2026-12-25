import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Instructors } from './instructors';

describe('Instructors', () => {
  it('render_WhenMembersHavePortraits_ShowsEachWithNameAndQualifications', async () => {
    // arrange
    TestBed.configureTestingModule({ imports: [Instructors], providers: [provideRouter([])] });

    // act
    const fixture: ComponentFixture<Instructors> = TestBed.createComponent(Instructors);
    await fixture.whenStable();
    const cards: HTMLElement[] = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('li'),
    );

    // assert
    expect(cards.map((card: HTMLElement) => card.querySelector('h3')?.textContent)).toEqual([
      'Artur Szymczak',
      'Maciej Latos',
      'Marceli Solecki',
      'Gabriela Świętochowska-Tauz',
    ]);
    for (const card of cards) {
      expect(card.querySelector('img')?.alt).toBe(card.querySelector('h3')?.textContent);
      expect(card.querySelector('p')?.textContent).not.toBe('');
    }
  });
});
