import { TEAM_MEMBERS } from '../../core/team/team-data';
import { TeamMember } from '../../core/team/team-member';
import { CourseDay, CourseEdition, CourseProgram } from './course';
import { COURSE_EDITIONS, COURSE_PROGRAMS } from './courses-data';

/** Checks of the content that is edited by hand until the backend takes it over. */
describe('course data', () => {
  it('COURSE_PROGRAMS_WhenListed_HaveAddressesOfTheirOwn', () => {
    // arrange
    const slugs: string[] = COURSE_PROGRAMS.map((program: CourseProgram) => program.slug);

    // act
    const unusable: string[] = slugs.filter(
      (slug: string) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug),
    );

    // assert
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(unusable).toEqual([]);
  });

  it('COURSE_PROGRAMS_WhenTaughtByInstructors_NameMembersOfTheTeam', () => {
    // arrange
    const team: Set<string> = new Set(TEAM_MEMBERS.map((member: TeamMember) => member.name));

    // act
    const unknown: string[] = COURSE_PROGRAMS.flatMap((program: CourseProgram) =>
      program.instructors.filter((name: string) => !team.has(name)),
    );

    // assert
    expect(unknown).toEqual([]);
  });

  it('COURSE_PROGRAMS_WhenSignUpIsOpen_HaveARegistrationFormAndAPrice', () => {
    // arrange
    const open: CourseProgram[] = COURSE_PROGRAMS.filter(
      (program: CourseProgram) => program.availability === 'open',
    );

    // act
    const incomplete: string[] = open
      .filter(
        (program: CourseProgram) => program.registrationUrl === null || program.pricePln === null,
      )
      .map((program: CourseProgram) => program.slug);

    // assert
    expect(open.length).toBeGreaterThan(0);
    expect(incomplete).toEqual([]);
  });

  it('COURSE_EDITIONS_WhenScheduled_BelongToACourseAndHaveIdsOfTheirOwn', () => {
    // arrange
    const slugs: Set<string> = new Set(
      COURSE_PROGRAMS.map((program: CourseProgram) => program.slug),
    );
    const ids: string[] = COURSE_EDITIONS.map((edition: CourseEdition) => edition.id);

    // act
    const orphans: string[] = COURSE_EDITIONS.filter(
      (edition: CourseEdition) => !slugs.has(edition.courseSlug),
    ).map((edition: CourseEdition) => edition.id);

    // assert
    expect(orphans).toEqual([]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('COURSE_EDITIONS_WhenScheduled_HaveRealDatesInOrder', () => {
    // arrange
    const isRealDate: (date: string) => boolean = (date: string): boolean => {
      const time: number = Date.parse(`${date}T00:00:00Z`);
      return !Number.isNaN(time) && new Date(time).toISOString().startsWith(date);
    };

    // act
    const wrong: string[] = COURSE_EDITIONS.filter((edition: CourseEdition) => {
      const days: string[] = edition.days?.map((day: CourseDay) => day.date) ?? [edition.date];
      return (
        !days.every(isRealDate) ||
        days[0] !== edition.date ||
        days.join() !== [...new Set(days)].sort().join()
      );
    }).map((edition: CourseEdition) => edition.id);

    // assert
    expect(wrong).toEqual([]);
  });
});
