import { Component } from '@angular/core';

/** A link that opens a new tab and says so to screen readers. */
@Component({
  selector: 'a[uvNewTab]',
  host: { target: '_blank', rel: 'noopener' },
  template: `<ng-content /><span class="uv-visually-hidden"> (otwiera się w nowej karcie)</span>`,
})
export class NewTabLink {}
