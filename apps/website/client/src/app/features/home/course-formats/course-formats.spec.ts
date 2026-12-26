import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CourseFormats } from './course-formats';

describe('CourseFormats', () => {
  async function render(): Promise<HTMLElement> {
    TestBed.configureTestingModule({ imports: [CourseFormats], providers: [provideRouter([])] });
    const fixture: ComponentFixture<CourseFormats> = TestBed.createComponent(CourseFormats);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('render_WhenCoursesBelongToFormats_LinksThemFromTheirCards', async () => {
    // arrange
    const expected: string[][] = [
      ['Central Line Care', 'IV PRO', 'Ratować czy usuwać?'],
      ['Opieka nad cewnikiem centralnym', 'Porty naczyniowe'],
      ['Midline Basic – cewnik pośredni w praktyce'],
    ];

    // act
    const element: HTMLElement = await render();
    const cards: string[][] = Array.from(element.querySelectorAll('.format'), (card: Element) =>
      Array.from(card.querySelectorAll('.format__courses a'), (link: Element) => link.textContent),
    );

    // assert
    expect(cards).toHaveLength(expected.length);
    expected.forEach((names: string[], index: number) => {
      expect(cards[index]).toEqual(expect.arrayContaining(names));
    });
    expect(element.querySelector('a[href="/kursy/porty-naczyniowe-w-praktyce"]')).not.toBeNull();
  });

  it('render_WhenCoursesHavePrices_LeavesThePricesOut', async () => {
    // arrange
    const price: RegExp = /zł|wycena/i;

    // act
    const element: HTMLElement = await render();

    // assert
    expect(element.textContent).not.toMatch(price);
  });

  it('render_WhenCourseIsClosed_LeavesItOut', async () => {
    // arrange
    const closedCourse: string = 'IV Steps';

    // act
    const element: HTMLElement = await render();

    // assert
    expect(element.textContent).not.toContain(closedCourse);
  });
});
