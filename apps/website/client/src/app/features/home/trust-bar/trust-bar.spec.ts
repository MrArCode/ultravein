import { render } from '../../../../testing/render';
import { CourseProgram } from '../../courses/course';
import { COURSE_PROGRAMS } from '../../courses/courses-data';
import { Publication } from '../../publications/publication';
import { PUBLICATIONS } from '../../publications/publications-data';
import { TrustBar } from './trust-bar';

/** The facts are written by hand, so they have to be compared with the data they speak about. */
describe('TrustBar', () => {
  it('render_WhenCoursesGrantPoints_ShowsTheirRealRange', async () => {
    // arrange
    const points: number[] = COURSE_PROGRAMS.map(
      (program: CourseProgram) => program.educationalPoints,
    ).filter((value: number | null): value is number => value !== null);

    // act
    const element: HTMLElement = await render(TrustBar);

    // assert
    expect(element.textContent).toContain(`${Math.min(...points)}–${Math.max(...points)} pkt`);
  });

  it('render_WhenPublicationsAreCounted_ShowsNoMoreThanThereAre', async () => {
    // arrange
    const years: number[] = PUBLICATIONS.map((publication: Publication) => publication.year);

    // act
    const element: HTMLElement = await render(TrustBar);
    const count: number = Number(element.textContent.match(/(\d+)\+/)?.[1]);

    // assert
    expect(PUBLICATIONS.length).toBeGreaterThanOrEqual(count);
    expect(element.textContent).toContain(`${Math.min(...years)}–${Math.max(...years)}`);
  });
});
