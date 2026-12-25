import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn, Routes } from '@angular/router';
import { CourseProgram } from './features/courses/course';
import { CoursesService } from './features/courses/courses-service';

const SITE_NAME: string = 'UltraVein';

/** Resolves the browser title of a course page from the course data. */
const courseTitle: ResolveFn<string> = (route: ActivatedRouteSnapshot): string => {
  const program: CourseProgram | undefined = inject(CoursesService).getProgram(
    route.paramMap.get('slug') ?? '',
  );
  return program === undefined ? `Nie znaleziono kursu – ${SITE_NAME}` : program.searchTitle;
};

/** An unknown course is a missing page, so search engines should leave it out. */
const courseMissing: ResolveFn<boolean> = (route: ActivatedRouteSnapshot): boolean =>
  inject(CoursesService).getProgram(route.paramMap.get('slug') ?? '') === undefined;

export const routes: Routes = [
  {
    path: '',
    title: `Kursy kaniulacji pod kontrolą USG dla medyków – ${SITE_NAME}`,
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'kursy',
    title: 'Kursy dla pielęgniarek i ratowników: dostęp naczyniowy, USG',
    loadComponent: () =>
      import('./features/courses/course-catalog/course-catalog').then((m) => m.CourseCatalog),
  },
  {
    path: 'kursy/:slug',
    title: courseTitle,
    resolve: { missing: courseMissing },
    loadComponent: () =>
      import('./features/courses/course-detail/course-detail').then((m) => m.CourseDetail),
  },
  {
    path: 'terminarz',
    title: `Terminarz kursów – ${SITE_NAME}`,
    loadComponent: () => import('./features/schedule/schedule').then((m) => m.Schedule),
  },
  {
    path: 'dla-placowek',
    title: `Szkolenia z dostępu naczyniowego dla szpitali – ${SITE_NAME}`,
    loadComponent: () => import('./features/institutions/institutions').then((m) => m.Institutions),
  },
  {
    path: 'o-nas',
    title: `O nas – ${SITE_NAME}`,
    loadComponent: () => import('./features/about/about').then((m) => m.About),
  },
  {
    path: 'zespol',
    title: `Zespół – ${SITE_NAME}`,
    loadComponent: () => import('./features/team/team').then((m) => m.Team),
  },
  {
    path: 'publikacje',
    title: `Publikacje – ${SITE_NAME}`,
    loadComponent: () => import('./features/publications/publications').then((m) => m.Publications),
  },
  {
    path: 'kontakt',
    title: `Kontakt – ${SITE_NAME}`,
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'regulamin',
    title: `Warunki uczestnictwa – ${SITE_NAME}`,
    loadComponent: () => import('./features/legal/terms/terms').then((m) => m.Terms),
  },
  {
    path: 'polityka-prywatnosci',
    title: `Polityka prywatności – ${SITE_NAME}`,
    loadComponent: () => import('./features/legal/privacy/privacy').then((m) => m.Privacy),
  },
  // Prerendered copy of the "not found" page, published as 404.html on static hosting.
  {
    path: 'nie-znaleziono',
    data: { missing: true },
    title: `Nie znaleziono strony – ${SITE_NAME}`,
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
  {
    path: '**',
    data: { missing: true },
    title: `Nie znaleziono strony – ${SITE_NAME}`,
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
