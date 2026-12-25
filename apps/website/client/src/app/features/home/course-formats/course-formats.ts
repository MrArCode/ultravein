import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CourseProgram } from '../../courses/course';
import { formatPriceRange } from '../../courses/course-price-pipe';
import { CoursesService } from '../../courses/courses-service';
import { COURSE_FORMAT_PARAMS } from '../../courses/course-format-param';
import { Icon } from '../../../shared/icon';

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
      priceNote: formatPriceRange(this.service.getOfferedPrograms('stationary')),
      courses: this.service.getOfferedPrograms('stationary'),
      image: 'images/courses/workshop-vr.webp',
      imageAlt: 'Kaniulacja na fantomie pod kontrolą USG',
      imageFocus: '50% 30%',
      linkPath: '/kursy',
      linkFormat: COURSE_FORMAT_PARAMS.stationary,
    },
    {
      title: 'Kursy online',
      description: 'Na żywo omówisz przypadki kliniczne i zadasz instruktorom własne pytania.',
      priceNote: formatPriceRange(this.service.getOfferedPrograms('online')),
      courses: this.service.getOfferedPrograms('online'),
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
      courses: this.service.getOfferedPrograms('in-house'),
      image: 'images/format-hospital.webp',
      imageAlt: 'Personel w strojach operacyjnych podczas procedury w szpitalu',
      imageFocus: '50% 0%',
      linkPath: '/dla-placowek',
      linkFormat: null,
    },
  ];
}
