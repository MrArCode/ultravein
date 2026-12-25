import { inject } from '@angular/core';
import { Route } from '@angular/router';
import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';
import { routes } from './app.routes';
import { CourseProgram } from './features/courses/course';
import { CoursesService } from './features/courses/courses-service';

/** Pages with a fixed address, rendered to static HTML at build time. */
const STATIC_PATHS: readonly string[] = routes
  .map((route: Route) => route.path ?? '')
  .filter((path: string) => path !== '**' && !path.includes(':'));

export const serverRoutes: ServerRoute[] = [
  ...STATIC_PATHS.map((path: string): ServerRoute => ({ path, renderMode: RenderMode.Prerender })),
  // Known courses are prerendered; an unknown slug is rendered on the server,
  // where the course page answers with a 404 status.
  {
    path: 'kursy/:slug',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.Server,
    getPrerenderParams: async (): Promise<Record<string, string>[]> =>
      inject(CoursesService)
        .getPrograms()
        .map((program: CourseProgram) => ({ slug: program.slug })),
  },
  // Unknown addresses are rendered on the server as the "not found" page with a 404 status.
  {
    path: '**',
    renderMode: RenderMode.Server,
    status: 404,
  },
];
