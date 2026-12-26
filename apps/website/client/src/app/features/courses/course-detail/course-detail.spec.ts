import { render } from '../../../../testing/render';
import { CourseEdition } from '../course';
import { CoursesService } from '../courses-service';
import { CourseDetail } from './course-detail';

describe('CourseDetail', () => {
  async function renderFacts(slug: string): Promise<HTMLElement> {
    const element: HTMLElement = await render(CourseDetail, { slug });
    return element.querySelector('.facts') as HTMLElement;
  }

  it('render_WhenCourseHasTwoEditions_ShowsBothDates', async () => {
    // arrange
    const slug: string = 'iv-pro-kaniulacja-naczyn-obwodowych';

    // act
    const facts: HTMLElement = await renderFacts(slug);

    // assert
    expect(facts.textContent).toContain('17 kwietnia 2027');
    expect(facts.textContent).toContain('12 czerwca 2027');
  });

  it('render_WhenCourseHasAPrice_ShowsItNextToTheDates', async () => {
    // arrange
    const slug: string = 'iv-pro-kaniulacja-naczyn-obwodowych';

    // act
    const facts: HTMLElement = await renderFacts(slug);

    // assert
    expect(facts.querySelector('.facts__price')?.textContent).toContain('1500\u00a0zł');
  });

  it('render_WhenCourseIsHybrid_ShowsPlaceAndHoursOfEachDay', async () => {
    // arrange
    const slug: string = 'central-line-care';

    // act
    const facts: HTMLElement = await renderFacts(slug);

    // assert
    expect(facts.textContent).toContain('7–8 maja 2027');
    expect(facts.textContent).toContain('piątek, 9:00–14:00, online');
    expect(facts.textContent).toContain('sobota, 9:00–15:40, Warszawa');
  });

  it('render_WhenDateIsNotKnown_OffersNotificationWithoutAcceptingTerms', async () => {
    // arrange
    const slug: string = 'porty-naczyniowe-w-praktyce';

    // act
    const facts: HTMLElement = await renderFacts(slug);
    const page: Element = facts.closest('.detail')!.parentElement!;

    // assert
    expect(page.querySelector('.detail__actions a')?.textContent).toContain('Termin i cena');
    expect(facts.textContent).toContain('Jeszcze nieustalony');
    expect(facts.textContent).toContain('Powiadom mnie o terminie');
    expect(facts.querySelector('a[href="/regulamin"]')).toBeNull();
  });

  it('render_WhenSignUpIsOpen_LinksTheTermsOfParticipation', async () => {
    // arrange
    const slug: string = 'iv-pro-kaniulacja-naczyn-obwodowych';

    // act
    const facts: HTMLElement = await renderFacts(slug);

    // assert
    expect(facts.textContent).toContain('Zapisz się na kurs');
    expect(facts.querySelector('a[href="/regulamin"]')).not.toBeNull();
  });

  it('render_WhenRecruitmentIsClosed_OffersInquiryInsteadOfRegistration', async () => {
    // arrange
    const slug: string = 'iv-steps';

    // act
    const facts: HTMLElement = await renderFacts(slug);

    // assert
    expect(facts.textContent).toContain('Nabór zakończony');
    expect(facts.querySelector('.action__button')?.getAttribute('href')).toBe(
      '/dla-placowek#zapytanie',
    );
  });

  it('render_WhenEditionsTakePlaceInDifferentCities_NamesBoth', async () => {
    // arrange
    const slug: string = 'iv-pro-kaniulacja-naczyn-obwodowych';
    const editions: CourseEdition[] = ['Warszawa', 'Kraków', 'Warszawa'].map(
      (location: string, index: number): CourseEdition => ({
        id: String(index),
        courseSlug: slug,
        date: `2027-04-1${index}`,
        timeRange: '9:00–16:30',
        location,
      }),
    );
    vi.spyOn(CoursesService.prototype, 'getEditionsOf').mockReturnValue(editions);

    // act
    const facts: HTMLElement = await renderFacts(slug);
    vi.restoreAllMocks();

    // assert
    expect(facts.textContent).toContain('Warszawa, Kraków');
  });
});
