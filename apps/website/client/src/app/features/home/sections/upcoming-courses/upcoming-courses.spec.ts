import { render } from '../../../../../testing/render';
import { UpcomingCourses } from './upcoming-courses';

describe('UpcomingCourses', () => {
  it('render_WhenFourEditionsAreAvailable_LinksTheNearestThreeToTheirCourses', async () => {
    // arrange
    const today: string = '2026-12-17';

    // act
    const element: HTMLElement = await render(UpcomingCourses, {}, today);
    const links: HTMLAnchorElement[] = Array.from(element.querySelectorAll('li a'));

    // assert
    expect(links.map((link: HTMLAnchorElement) => link.getAttribute('href'))).toEqual([
      '/kursy/iv-pro-kaniulacja-naczyn-obwodowych',
      '/kursy/central-line-care',
      '/kursy/ratowac-czy-usuwac',
    ]);
    expect(element.querySelector('.event__location')?.textContent).toContain('Warszawa');
    expect(element.querySelector('.event__price')?.textContent).toBe('1500\u00a0zł');
    expect(element.querySelector('time')?.dateTime).toBe('2027-04-17');
    expect(element.querySelector('time')?.textContent).toContain('kwi');
  });

  it('render_WhenCourseHasNoShortLabel_DisplaysItsTitleAndLocation', async () => {
    // arrange
    const today: string = '2026-12-14';

    // act
    const element: HTMLElement = await render(UpcomingCourses, {}, today);

    // assert
    expect(element.querySelector('li strong')?.textContent).toContain('cewnikiem centralnym');
    expect(element.querySelector('li')?.textContent).toContain('Online');
  });

  it('render_WhenNoEditionsRemain_LinksToCatalog', async () => {
    // arrange
    const today: string = '2027-07-01';

    // act
    const element: HTMLElement = await render(UpcomingCourses, {}, today);

    // assert
    expect(element.querySelector('time')).toBeNull();
    expect(element.querySelector('a[href="/kursy"]')).not.toBeNull();
  });
});
