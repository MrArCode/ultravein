import { Pipe, PipeTransform } from '@angular/core';
import { CourseProgram } from './course';

/** Four digits stay together ("1500 zł") and larger amounts are grouped ("12 000 zł"). */
const PRICE_FORMAT: Intl.NumberFormat = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  maximumFractionDigits: 0,
});

/** Lowest and highest price of several courses ("1000–2100 zł"); empty when none has a price. */
export function formatPriceRange(programs: readonly Pick<CourseProgram, 'pricePln'>[]): string {
  const prices: number[] = programs
    .map((program: Pick<CourseProgram, 'pricePln'>) => program.pricePln)
    .filter((price: number | null): price is number => price !== null);
  if (prices.length === 0) {
    return '';
  }
  const lowest: string = PRICE_FORMAT.format(Math.min(...prices));
  const highest: string = PRICE_FORMAT.format(Math.max(...prices));
  return lowest === highest ? highest : `${lowest.replace(/\s*zł$/, '')}–${highest}`;
}

/** Price of a course as shown everywhere on the website, or its note when there is no price. */
@Pipe({ name: 'coursePrice' })
export class CoursePricePipe implements PipeTransform {
  transform(program: Pick<CourseProgram, 'pricePln' | 'priceNote'>): string {
    return program.pricePln === null
      ? (program.priceNote ?? '')
      : PRICE_FORMAT.format(program.pricePln);
  }
}
