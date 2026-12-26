import { render } from '../../../testing/render';
import { Schedule } from './schedule';

describe('Schedule', () => {
  async function renderSchedule(format: string | undefined, today?: string): Promise<HTMLElement> {
    return render(Schedule, { forma: format }, today);
  }

  it('render_WhenFilterIsNotSet_ShowsAllDatesAndAllCoursesAwaitingDate', async () => {
    // arrange
    const format: undefined = undefined;

    // act
    const element: HTMLElement = await renderSchedule(format);

    // assert
    expect(element.querySelectorAll('.row')).toHaveLength(4);
    expect(element.querySelectorAll('.awaiting__row')).toHaveLength(2);
    expect(element.querySelector('.schedule__empty')).toBeNull();
  });

  it('render_WhenCoursesHavePrices_LeavesThemToTheCoursePages', async () => {
    // arrange
    const price: RegExp = /zł|wycena/i;

    // act
    const element: HTMLElement = await renderSchedule(undefined);

    // assert
    expect(element.querySelectorAll('.row').length).toBeGreaterThan(0);
    expect(element.textContent).not.toMatch(price);
  });

  it('render_WhenFormatHasNoChipInTheSchedule_ShowsAllDates', async () => {
    // arrange
    const format: string = 'w-placowce';

    // act
    const element: HTMLElement = await renderSchedule(format);

    // assert
    expect(element.querySelector('.uv-chip--active')?.textContent).toBe('Wszystkie');
    expect(element.querySelectorAll('.row')).toHaveLength(4);
  });

  it('render_WhenAllDatesHavePassed_OmitsTheLinkToAllDates', async () => {
    // arrange
    const today: string = '2027-07-01';

    // act
    const element: HTMLElement = await renderSchedule(undefined, today);
    const empty: Element | null = element.querySelector('.schedule__empty');

    // assert
    expect(empty?.textContent).toContain('Nie ma teraz zaplanowanych terminów.');
    expect(empty?.querySelector('a')).toBeNull();
  });

  it('render_WhenFormatHasNoDates_PointsToItsCoursesAwaitingDate', async () => {
    // arrange
    const format: string = 'online';

    // act
    const element: HTMLElement = await renderSchedule(format);
    const places: string[] = Array.from(
      element.querySelectorAll('.awaiting__meta'),
      (place: Element) => place.textContent,
    );

    // assert
    expect(element.querySelector('.schedule__empty')?.textContent).toContain('czekają na termin');
    expect(places).toHaveLength(2);
    expect(places.every((place: string) => place.includes('Online'))).toBe(true);
  });
});
