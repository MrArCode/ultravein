import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COURSE_FORMAT_PARAMS, CourseFormatFilter } from '../../../core/utils/course-format-param';

/** One chip; the param is the value of the "forma" query parameter, null shows all courses. */
interface FilterChip {
  readonly label: string;
  readonly format: CourseFormatFilter | null;
  readonly param: string | null;
}

const LABELS: Readonly<Record<CourseFormatFilter, string>> = {
  stationary: 'Stacjonarne',
  online: 'Online',
  'in-house': 'W placówce',
};

/** Chips that filter a page with courses by their format. */
@Component({
  selector: 'uv-format-filter',
  imports: [RouterLink],
  templateUrl: './format-filter.html',
  styleUrl: './format-filter.scss',
})
export class FormatFilter {
  /** Address of the filtered page. */
  readonly path: InputSignal<string> = input.required<string>();
  readonly formats: InputSignal<readonly CourseFormatFilter[]> =
    input.required<readonly CourseFormatFilter[]>();
  readonly active: InputSignal<CourseFormatFilter | null> =
    input.required<CourseFormatFilter | null>();

  protected readonly chips: Signal<readonly FilterChip[]> = computed(() => [
    { label: 'Wszystkie', format: null, param: null },
    ...this.formats().map((format: CourseFormatFilter): FilterChip => ({
      label: LABELS[format],
      format,
      param: COURSE_FORMAT_PARAMS[format],
    })),
  ]);
}
