import { Component } from '@angular/core';
import { TRUSTED_BY } from './trusted-by-data';

/** Names of institutions that have ordered trainings, passing by from left to right without an end. */
@Component({
  selector: 'uv-trusted-by',
  templateUrl: './trusted-by.html',
  styleUrl: './trusted-by.scss',
})
export class TrustedBy {
  protected readonly names: readonly string[] = TRUSTED_BY;
  /** Time of one round; it grows with the text, so the speed does not depend on the names. */
  protected readonly seconds: number = Math.round(TRUSTED_BY.join().length * 0.4);
}
