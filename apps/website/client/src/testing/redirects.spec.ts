import { readFileSync } from 'node:fs';
import { Route } from '@angular/router';
import { routes } from '../app/app.routes';
import { CourseProgram } from '../app/features/courses/course';
import { COURSE_PROGRAMS } from '../app/features/courses/courses-data';

/** The redirects are read by the hosting only, so a wrong address would show up after the launch. */
describe('.htaccess', () => {
  const rules: readonly RegExpMatchArray[] = [
    ...readFileSync('public/.htaccess', 'utf8').matchAll(
      /^RewriteRule (\S+) (?:https:\/\/ultravein\.pl(\/\S*)) \[/gm,
    ),
  ];

  it('rules_WhenTheyLeadToAPage_NameAPageThatExists', () => {
    // arrange
    const pages: Set<string> = new Set([
      ...routes.map((route: Route) => (route.path === '' ? '/' : `/${route.path}/`)),
      ...COURSE_PROGRAMS.map((program: CourseProgram) => `/kursy/${program.slug}/`),
    ]);
    const targets: string[] = rules
      .map((rule: RegExpMatchArray) => rule[2])
      .filter((target: string) => !target.includes('$1') && !/\.\w+$/.test(target));

    // act
    const wrong: string[] = targets.filter((target: string) => !pages.has(target));

    // assert
    expect(targets.length).toBeGreaterThan(15);
    expect(wrong).toEqual([]);
  });

  it('rules_WhenANewPageIsOpened_LeaveItsAddressAlone', () => {
    // arrange
    const addresses: string[] = [
      ...routes.map((route: Route) => `${route.path}/`),
      ...COURSE_PROGRAMS.map((program: CourseProgram) => `kursy/${program.slug}/`),
    ].filter((address: string) => !/[:*]/.test(address));
    const patterns: RegExp[] = rules
      .filter((rule: RegExpMatchArray) => !rule[2].includes('$1'))
      .map((rule: RegExpMatchArray) => new RegExp(rule[1]));

    // act
    const caught: string[] = addresses.filter((address: string) =>
      patterns.some((pattern: RegExp) => pattern.test(address)),
    );

    // assert
    expect(caught).toEqual([]);
  });
});
