import { Pipe, PipeTransform } from '@angular/core';
import { CourseProgram } from './course';

/** Four digits stay together ("1500 zł") and larger amounts are grouped ("12 000 zł"). */
const PRICE_FORMAT: Intl.NumberFormat = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  maximumFractionDigits: 0,
});

/** Price of a course as shown on its own page, the only place with prices, or its note when there is no price. */
@Pipe({ name: 'coursePrice' })
export class CoursePricePipe implements PipeTransform {
  transform(program: Pick<CourseProgram, 'pricePln' | 'priceNote'>): string {
    return program.pricePln === null
      ? (program.priceNote ?? '')
      : PRICE_FORMAT.format(program.pricePln);
  }
}
