import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AgendaItem, CourseFormat } from '../../courses/course';
import { CoursesService } from '../../courses/courses-service';
import { CoursePricePipe } from '../../courses/course-price-pipe';
import { EditionDaysPipe } from '../../courses/edition-date';
import { COURSE_FORMAT_ICONS } from '../../courses/course-format-icons';
import { Icon, IconName } from '../../../shared/icon';

const UPCOMING_LIMIT: number = 3;

/** Home page section with the nearest course editions. */
@Component({
  selector: 'uv-upcoming-courses',
  imports: [CoursePricePipe, DatePipe, EditionDaysPipe, Icon, RouterLink],
  templateUrl: './upcoming-courses.html',
  styleUrl: './upcoming-courses.scss',
})
export class UpcomingCourses {
  protected readonly items: readonly AgendaItem[] =
    inject(CoursesService).getUpcoming(UPCOMING_LIMIT);
  protected readonly formatIcons: Readonly<Record<CourseFormat, IconName>> = COURSE_FORMAT_ICONS;
}
