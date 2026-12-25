import { CoursePricePipe } from './course-price-pipe';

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
