import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  TRAINING_PLACES,
  TrainingPlace,
} from '../../../institutions/training-places/training-places-data';
import { TrainingMap } from './training-map';

describe('TrainingMap', () => {
  async function render(): Promise<HTMLElement> {
    const fixture: ComponentFixture<TrainingMap> = TestBed.createComponent(TrainingMap);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('render_WhenLocationsAreKnown_ShowsEachOnTheMap', async () => {
    // arrange
    const cities: string[] = TRAINING_PLACES.map((place: TrainingPlace) => place.city);

    // act
    const element: HTMLElement = await render();
    const pins: string[] = Array.from(
      element.querySelectorAll('.map__name'),
      (name: Element) => name.textContent,
    );

    // assert
    expect(pins).toEqual(cities);
  });

  it('render_WhenLocationsAreProjected_PlacesPinsByGeography', async () => {
    // arrange
    const cities: string[] = ['Jelenia Góra', 'Warszawa', 'Krosno'];

    // act
    const element: HTMLElement = await render();
    const pins: HTMLElement[] = Array.from(element.querySelectorAll<HTMLElement>('.map__pin'));
    const [jeleniaGora, warszawa, krosno]: CSSStyleDeclaration[] = cities.map(
      (city: string) => pins.find((pin: HTMLElement) => pin.textContent.includes(city))!.style,
    );

    // assert
    expect(parseFloat(jeleniaGora.left)).toBeLessThan(parseFloat(warszawa.left));
    expect(parseFloat(warszawa.left)).toBeLessThan(parseFloat(krosno.left));
    expect(parseFloat(warszawa.top)).toBeLessThan(parseFloat(jeleniaGora.top));
    expect(parseFloat(jeleniaGora.top)).toBeLessThan(parseFloat(krosno.top));
  });
});
