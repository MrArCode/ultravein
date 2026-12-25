import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WORKSHOP_LOCATIONS, WorkshopLocation } from '../../../core/data/workshops.data';
import { TrainingPlaces } from './training-places';

describe('TrainingPlaces', () => {
  async function render(): Promise<HTMLElement> {
    const fixture: ComponentFixture<TrainingPlaces> = TestBed.createComponent(TrainingPlaces);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('render_WhenLocationsAreKnown_ListsEveryCity', async () => {
    // arrange
    const cities: string[] = WORKSHOP_LOCATIONS.map((place: WorkshopLocation) => place.city);

    // act
    const element: HTMLElement = await render();

    // assert
    expect(
      Array.from(element.querySelectorAll('strong'), (name: Element) => name.textContent),
    ).toEqual(cities);
  });

  it('render_WhenLocationHasNoReport_OmitsTheLink', async () => {
    // arrange
    const reported: number = WORKSHOP_LOCATIONS.filter(
      (place: WorkshopLocation) => place.reportUrl !== null,
    ).length;

    // act
    const element: HTMLElement = await render();

    // assert
    expect(element.querySelectorAll('a')).toHaveLength(reported);
  });
});
