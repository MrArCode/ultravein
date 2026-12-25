import { render } from '../../../../../testing/render';
import { CourseAvailability, CourseProgram } from '../../course';
import { COURSE_PROGRAMS } from '../../courses-data';
import { CourseAction } from './course-action';

describe('CourseAction', () => {
  const formUrl: string = 'https://example.com/form';

  async function renderAction(
    availability: CourseAvailability,
    registrationUrl: string | null,
    showHint: boolean = false,
  ): Promise<HTMLElement> {
    const program: CourseProgram = {
      ...COURSE_PROGRAMS[0],
      title: 'Kurs testowy',
      registrationUrl,
    };
    return render(CourseAction, { program, availability, showHint });
  }

  it.each([
    ['open', formUrl, 'Zapisz się na kurs', formUrl],
    ['open', null, 'Zapisz się na kurs', '/kontakt'],
    ['planned', formUrl, 'Powiadom mnie o terminie', 'mailto:'],
    ['sold-out', formUrl, 'Zapisz się na listę rezerwową', 'mailto:'],
    ['on-request', null, 'Zapytaj o szkolenie', '/dla-placowek#zapytanie'],
    ['on-request', formUrl, 'Zgłoś placówkę do projektu', formUrl],
    ['closed', formUrl, 'Zapytaj o szkolenie', '/dla-placowek#zapytanie'],
  ] as const)(
    'render_WhenCourseIs[%s]AndFormIs[%s]_Offers[%s]',
    async (
      availability: CourseAvailability,
      registrationUrl: string | null,
      label: string,
      address: string,
    ) => {
      // arrange
      const expected: RegExp = new RegExp(`^${address.replace(/[/#?.]/g, '\\$&')}`);

      // act
      const element: HTMLElement = await renderAction(availability, registrationUrl);
      const links: HTMLAnchorElement[] = Array.from(element.querySelectorAll('a'));

      // assert
      expect(links).toHaveLength(1);
      expect(links[0].textContent.trim()).toBe(label);
      expect(links[0].getAttribute('href')).toMatch(expected);
    },
  );

  it('render_WhenCourseIsSoldOut_NamesTheCourseInTheMessage', async () => {
    // arrange
    const availability: CourseAvailability = 'sold-out';

    // act
    const element: HTMLElement = await renderAction(availability, null);
    const address: string = decodeURIComponent(element.querySelector('a')!.href);

    // assert
    expect(address).toContain('Lista rezerwowa: Kurs testowy');
  });

  it('render_WhenHintIsAskedFor_ExplainsWhatHappensNext', async () => {
    // arrange
    const showHint: boolean = true;

    // act
    const withHint: HTMLElement = await renderAction('open', formUrl, showHint);

    // assert
    expect(withHint.querySelector('.action__hint')?.textContent).toContain(
      'formularz zgłoszeniowy',
    );
  });
});
