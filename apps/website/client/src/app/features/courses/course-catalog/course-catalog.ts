import { Component, computed, inject, input, InputSignal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CourseProgram } from '../../../core/models/course';
import { CoursesService } from '../../../core/services/courses.service';
import { PageMetaService } from '../../../core/services/page-meta.service';
import {
  CourseFormatFilter,
  parseCourseFormatParam,
} from '../../../core/utils/course-format-param';
import { CourseCard } from '../../../shared/ui/course-card/course-card';
import { FormatFilter } from '../../../shared/ui/format-filter/format-filter';
import { Icon } from '../../../shared/ui/icon/icon';
import { PageHeader } from '../../../shared/ui/page-header/page-header';

@Component({
  selector: 'uv-course-catalog',
  imports: [CourseCard, FormatFilter, Icon, PageHeader, RouterLink],
  templateUrl: './course-catalog.html',
  styleUrl: './course-catalog.scss',
})
export class CourseCatalog {
  /** Bound from the "forma" query parameter by the router. */
  readonly forma: InputSignal<string | undefined> = input<string | undefined>();

  private readonly courses: CoursesService = inject(CoursesService);

  protected readonly formats: readonly CourseFormatFilter[] = ['stationary', 'online', 'in-house'];

  protected readonly activeFormat: Signal<CourseFormatFilter | null> = computed(() =>
    parseCourseFormatParam(this.forma()),
  );

  protected readonly programs: Signal<readonly CourseProgram[]> = computed(() =>
    this.courses.getProgramsByFormat(this.activeFormat()),
  );

  constructor() {
    inject(PageMetaService).setDescription(
      'Katalog kursów UltraVein: kaniulacja pod kontrolą USG, cewniki pośrednie, dostępy centralne, porty naczyniowe i postępowanie w powikłaniach. Stacjonarnie, online i w placówkach.',
    );
  }
}
