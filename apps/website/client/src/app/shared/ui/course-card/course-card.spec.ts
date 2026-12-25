import { render } from '../../../../testing/render';
import { COURSE_PROGRAMS } from '../../../core/data/courses.data';
import { CourseProgram } from '../../../core/models/course';
import { CourseCard } from './course-card';

describe('CourseCard', () => {
  async function renderCard(slug: string, today: string): Promise<HTMLElement> {
    const program: CourseProgram | undefined = COURSE_PROGRAMS.find(
      (candidate: CourseProgram) => candidate.slug === slug,
    );
    return render(CourseCard, { program }, today);
  }

  it('render_WhenMultipleEditionsRemain_LinksToCourseAndShowsNearestDate', async () => {
    // arrange
    const slug: string = 'iv-pro-kaniulacja-naczyn-obwodowych';

    // act
    const card: HTMLElement = await renderCard(slug, '2026-12-17');

    // assert
    expect(card.querySelector('a')?.getAttribute('href')).toBe('/kursy/' + slug);
    expect(card.querySelector('time')?.dateTime).toBe('2027-04-17');
    expect(card.querySelector('time')?.textContent).toContain('17 kwietnia 2027');
    expect(card.querySelector('.card__status')?.textContent).toContain('Zapisy otwarte');
  });

  it('render_WhenLastEditionHasPassed_OmitsTheDateAndShowsPlannedStatus', async () => {
    // arrange
    const slug: string = 'iv-pro-kaniulacja-naczyn-obwodowych';

    // act
    const card: HTMLElement = await renderCard(slug, '2027-07-01');

    // assert
    expect(card.querySelector('time')).toBeNull();
    expect(card.querySelector('.card__status')?.textContent).toContain('Termin do ustalenia');
  });

  it('render_WhenCourseIsOnRequest_DisplaysIndividualPricing', async () => {
    // arrange
    const slug: string = 'midline-basic-w-placowce';

    // act
    const card: HTMLElement = await renderCard(slug, '2026-12-17');

    // assert
    expect(card.querySelector('time')).toBeNull();
    expect(card.querySelector('.card__price')?.textContent).toContain('Wycena indywidualna');
    expect(card.querySelector('.card__status')?.textContent).toContain('Na zamówienie');
  });
});
