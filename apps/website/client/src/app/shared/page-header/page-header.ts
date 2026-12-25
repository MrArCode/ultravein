import { NgOptimizedImage } from '@angular/common';
import { Component, input, InputSignal } from '@angular/core';
import { BANNER_PHOTO_LOADER } from '../banner-photo';

/** A page introduction with optional workshop photography and page-specific actions. */
@Component({
  selector: 'uv-page-header',
  imports: [NgOptimizedImage],
  providers: [BANNER_PHOTO_LOADER],
  templateUrl: './page-header.html',
  styleUrl: './page-header.scss',
  // Without this the browser would show the title as a tooltip over the whole banner.
  host: { '[attr.title]': 'null' },
})
export class PageHeader {
  readonly title: InputSignal<string> = input.required<string>();
  readonly accent: InputSignal<string | null> = input<string | null>(null);
  readonly eyebrow: InputSignal<string | null> = input<string | null>(null);
  readonly lead: InputSignal<string | null> = input<string | null>(null);
  readonly image: InputSignal<string | null> = input<string | null>(null);
  /** Part of the photo kept in view when it is cropped (CSS object-position). */
  readonly imageFocus: InputSignal<string> = input('center');
  readonly compactTitle: InputSignal<boolean> = input(false);
}
