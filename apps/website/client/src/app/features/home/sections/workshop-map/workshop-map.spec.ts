import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WORKSHOP_LOCATIONS, WorkshopLocation } from '../../../../core/data/workshops.data';
import { WorkshopMap } from './workshop-map';

describe('WorkshopMap', () => {
  async function render(): Promise<HTMLElement> {
    const fixture: ComponentFixture<WorkshopMap> = TestBed.createComponent(WorkshopMap);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('render_WhenLocationsAreKnown_ShowsEachOnTheMapAndInTheList', async () => {
    // arrange
    const cities: string[] = WORKSHOP_LOCATIONS.map((place: WorkshopLocation) => place.city);

    // act
    const element: HTMLElement = await render();
    const pins: string[] = Array.from(
      element.querySelectorAll('.map__name'),
      (name: Element) => name.textContent,
    );
    const rows: string[] = Array.from(
      element.querySelectorAll('.places strong'),
      (name: Element) => name.textContent,
    );

    // assert
    expect(pins).toEqual(cities);
    expect(rows).toEqual(cities);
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

  it('render_WhenLocationHasNoReport_OmitsTheLink', async () => {
    // arrange
    const reported: number = WORKSHOP_LOCATIONS.filter(
      (place: WorkshopLocation) => place.reportUrl !== null,
    ).length;

    // act
    const element: HTMLElement = await render();

    // assert
    expect(element.querySelectorAll('.places a')).toHaveLength(reported);
  });
});
