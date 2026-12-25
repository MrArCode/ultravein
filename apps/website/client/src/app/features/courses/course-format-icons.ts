import { CourseFormat } from './course';
import { IconName } from '../../shared/icon';

/** Icon shown next to each course format. */
export const COURSE_FORMAT_ICONS: Readonly<Record<CourseFormat, IconName>> = {
  stationary: 'map-pin',
  online: 'monitor',
  hybrid: 'map-pin',
  'in-house': 'building',
};
