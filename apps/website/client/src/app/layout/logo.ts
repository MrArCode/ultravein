import { Component, input, InputSignal } from '@angular/core';

/**
 * White UltraVein logo for dark backgrounds, 248 px wide unless the parent makes it smaller.
 * Pictures instead of the SVG file (tools/logo-white.svg), because browsers draw the slanted and
 * round strokes of a small SVG with jagged edges.
 */
@Component({
  selector: 'uv-logo',
  template: `
    <img
      src="images/brand/logo-white-496.webp"
      srcset="
        images/brand/logo-white-144.webp 144w,
        images/brand/logo-white-248.webp 248w,
        images/brand/logo-white-310.webp 310w,
        images/brand/logo-white-372.webp 372w,
        images/brand/logo-white-496.webp 496w,
        images/brand/logo-white-744.webp 744w
      "
      [sizes]="sizes()"
      width="248"
      height="32"
      alt="UltraVein"
    />
  `,
  styles: `
    :host {
      display: block;
      width: 15.5rem;
      max-width: 100%;
    }

    img {
      width: 100%;
    }
  `,
})
export class Logo {
  /** Widths of the logo on the page, for the browser to choose the right picture. */
  readonly sizes: InputSignal<string> = input<string>('15.5rem');
}
