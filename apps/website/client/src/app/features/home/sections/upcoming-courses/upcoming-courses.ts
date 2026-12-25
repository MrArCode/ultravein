import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AgendaItem } from '../../../../core/models/course';
import { CoursesService } from '../../../../core/services/courses.service';
import { CoursePricePipe } from '../../../../core/utils/course-price';
import { EditionDaysPipe } from '../../../../core/utils/edition-date';
import { Icon } from '../../../../shared/ui/icon/icon';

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
}
