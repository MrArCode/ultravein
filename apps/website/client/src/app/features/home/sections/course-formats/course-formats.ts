import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COURSE_FORMAT_PARAMS } from '../../../../core/utils/course-format-param';
import { Icon } from '../../../../shared/ui/icon/icon';

/** One of the ways a training can be delivered. */
interface CourseFormatOffer {
  readonly title: string;
  readonly description: string;
  readonly priceNote: string;
  readonly image: string;
  readonly imageAlt: string;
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
  protected readonly offers: readonly CourseFormatOffer[] = [
    {
      title: 'Kursy stacjonarne',
      description: 'W Warszawie przećwiczysz procedury na fantomach z użyciem aparatów USG.',
      priceNote: '1000–2100 zł',
      image: 'images/format-stationary.webp',
      imageAlt: 'Uczestnicy warsztatów stacjonarnych przy stanowiskach ćwiczeniowych',
      linkPath: '/kursy',
      linkFormat: COURSE_FORMAT_PARAMS.stationary,
    },
    {
      title: 'Kursy online',
      description: 'Na żywo omówisz przypadki kliniczne i zadasz instruktorom własne pytania.',
      priceNote: '200–400 zł',
      image: 'images/format-online.webp',
      imageAlt: 'Praca z materiałami szkoleniowymi na laptopie',
      linkPath: '/kursy',
      linkFormat: COURSE_FORMAT_PARAMS.online,
    },
    {
      title: 'W Twojej placówce',
      description: 'Przyjedziemy ze sprzętem i poprowadzimy warsztaty dla całego zespołu.',
      priceNote: 'Wycena indywidualna',
      image: 'images/format-hospital.webp',
      imageAlt: 'Personel w strojach operacyjnych podczas procedury w szpitalu',
      linkPath: '/dla-placowek',
      linkFormat: null,
    },
  ];
}
