import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CourseProgram } from '../../../../core/models/course';
import { CoursesService } from '../../../../core/services/courses.service';
import {
  COURSE_FORMAT_PARAMS,
  CourseFormatFilter,
} from '../../../../core/utils/course-format-param';
import { Icon } from '../../../../shared/ui/icon/icon';

/** One of the ways a training can be delivered. */
interface CourseFormatOffer {
  readonly title: string;
  readonly description: string;
  readonly priceNote: string;
  /** Courses delivered this way, without those that take no more participants. */
  readonly courses: readonly CourseProgram[];
  readonly image: string;
  readonly imageAlt: string;
  /** Part of the photo kept in view when it is cropped (CSS object-position). */
  readonly imageFocus: string;
  readonly linkPath: string;
  /** Value of the "forma" query parameter of the catalog, or null for a page without a filter. */
  readonly linkFormat: string | null;
}

@Component({
  selector: 'uv-course-formats',
  imports: [Icon, NgOptimizedImage, RouterLink],
  templateUrl: './course-formats.html',
  styleUrl: './course-formats.scss',
})
export class CourseFormats {
  private readonly service: CoursesService = inject(CoursesService);

  protected readonly offers: readonly CourseFormatOffer[] = [
    {
      title: 'Kursy stacjonarne',
      description: 'W Warszawie przećwiczysz procedury na fantomach z użyciem aparatów USG.',
      priceNote: '1000–2100\u00a0zł',
      courses: this.getOpenCourses('stationary'),
      image: 'images/courses/workshop-vr.webp',
      imageAlt: 'Kaniulacja na fantomie pod kontrolą USG',
      imageFocus: '50% 30%',
      linkPath: '/kursy',
      linkFormat: COURSE_FORMAT_PARAMS.stationary,
    },
    {
      title: 'Kursy online',
      description: 'Na żywo omówisz przypadki kliniczne i zadasz instruktorom własne pytania.',
      priceNote: '200–400\u00a0zł',
      courses: this.getOpenCourses('online'),
      image: 'images/format-online.webp',
      imageAlt: 'Praca z materiałami szkoleniowymi na laptopie',
      imageFocus: '0% 85%',
      linkPath: '/kursy',
      linkFormat: COURSE_FORMAT_PARAMS.online,
    },
    {
      title: 'W Twojej placówce',
      description: 'Przyjedziemy ze sprzętem i poprowadzimy warsztaty dla całego zespołu.',
      priceNote: 'Wycena indywidualna',
      courses: this.getOpenCourses('in-house'),
      image: 'images/format-hospital.webp',
      imageAlt: 'Personel w strojach operacyjnych podczas procedury w szpitalu',
      imageFocus: '50% 0%',
      linkPath: '/dla-placowek',
      linkFormat: null,
    },
  ];

  private getOpenCourses(format: CourseFormatFilter): readonly CourseProgram[] {
    return this.service
      .getProgramsByFormat(format)
      .filter((course: CourseProgram) => course.availability !== 'closed');
  }
}
