import { render } from '../../../../testing/render';
import { CourseCatalog } from './course-catalog';

describe('CourseCatalog', () => {
  async function renderCatalog(format: string | undefined): Promise<HTMLElement> {
    return render(CourseCatalog, { forma: format });
  }

  it('render_WhenFilterIsNotSet_StartsWithTheNearestCourseAndEndsWithTheHospitalOffer', async () => {
    // arrange
    const format: undefined = undefined;

    // act
    const element: HTMLElement = await renderCatalog(format);
    const links: (string | null)[] = Array.from(
      element.querySelectorAll('.uv-cards a'),
      (link: Element) => link.getAttribute('href'),
    );

    // assert
    expect(links[0]).toBe('/kursy/iv-pro-kaniulacja-naczyn-obwodowych');
    expect(links.at(-1)).toBe('/dla-placowek');
    expect(links).toHaveLength(12);
  });

  it('render_WhenFormatIsChosen_ShowsAndAnnouncesOnlyItsCourses', async () => {
    // arrange
    const format: string = 'online';

    // act
    const element: HTMLElement = await renderCatalog(format);

    // assert
    expect(element.querySelectorAll('uv-course-card')).toHaveLength(4);
    expect(element.querySelector('[role="status"]')?.textContent).toContain('4');
    expect(element.querySelector('.uv-chip--active')?.textContent).toBe('Online');
  });
});
