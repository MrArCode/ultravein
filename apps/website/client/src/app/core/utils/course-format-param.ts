import { CourseFormat } from '../models/course';

/** Formats that courses can be filtered by. */
export type CourseFormatFilter = Exclude<CourseFormat, 'hybrid'>;

/** Values of the "forma" query parameter used by catalog and schedule links. */
export const COURSE_FORMAT_PARAMS: Readonly<Record<CourseFormatFilter, string>> = {
  stationary: 'stacjonarne',
  online: 'online',
  'in-house': 'w-placowce',
};

const FORMATS_BY_PARAM: ReadonlyMap<string, CourseFormatFilter> = new Map(
  (Object.entries(COURSE_FORMAT_PARAMS) as [CourseFormatFilter, string][]).map(
    ([format, param]: [CourseFormatFilter, string]) => [param, format],
  ),
);

/**
 * Whether a course belongs to a format filter. A hybrid course is listed with the on-site ones,
 * because its participants have to come to at least one day.
 */
export function matchesCourseFormat(
  format: CourseFormat,
  filter: CourseFormatFilter | null,
): boolean {
  return filter === null || format === filter || (filter === 'stationary' && format === 'hybrid');
}

/** Parses the "forma" query parameter; an unknown or missing value means no filter. */
export function parseCourseFormatParam(param: string | undefined): CourseFormatFilter | null {
  if (param === undefined) {
    return null;
  }
  return FORMATS_BY_PARAM.get(param) ?? null;
}
