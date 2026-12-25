import { CoursePricePipe, formatPriceRange } from './course-price-pipe';

describe('CoursePricePipe', () => {
  it('transform_WhenPriceHasFourDigits_KeepsThemTogether', () => {
    // arrange
    const pipe: CoursePricePipe = new CoursePricePipe();

    // act
    const price: string = pipe.transform({ pricePln: 1500, priceNote: null });

    // assert
    expect(price).toBe('1500\u00a0zł');
  });

  it('transform_WhenPriceIsNotFixed_ReturnsTheNote', () => {
    // arrange
    const pipe: CoursePricePipe = new CoursePricePipe();

    // act
    const price: string = pipe.transform({ pricePln: null, priceNote: 'Wycena indywidualna' });

    // assert
    expect(price).toBe('Wycena indywidualna');
  });
});

describe('formatPriceRange', () => {
  it.each([
    [[1500, 1000, null, 2100], '1000–2100\u00a0zł'],
    [[200, 200], '200\u00a0zł'],
    [[9000, 12000], '9000–12\u00a0000\u00a0zł'],
    [[null], ''],
  ])(
    'formatPriceRange_WhenPricesAre[%s]_Returns[%s]',
    (prices: (number | null)[], expected: string) => {
      // arrange
      const programs: { pricePln: number | null }[] = prices.map((pricePln: number | null) => ({
        pricePln,
      }));

      // act
      const range: string = formatPriceRange(programs);

      // assert
      expect(range).toBe(expected);
    },
  );
});
