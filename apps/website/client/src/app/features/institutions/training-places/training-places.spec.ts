import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TRAINING_PLACES, TrainingPlace } from './training-places-data';
import { TrainingPlaces } from './training-places';

describe('TrainingPlaces', () => {
  async function render(): Promise<HTMLElement> {
    const fixture: ComponentFixture<TrainingPlaces> = TestBed.createComponent(TrainingPlaces);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('render_WhenLocationsAreKnown_ListsEveryCity', async () => {
    // arrange
    const cities: string[] = TRAINING_PLACES.map((place: TrainingPlace) => place.city);

    // act
    const element: HTMLElement = await render();

    // assert
    expect(
      Array.from(element.querySelectorAll('strong'), (name: Element) => name.textContent),
    ).toEqual(cities);
  });

  it('render_WhenLocationHasNoReport_OmitsTheLink', async () => {
    // arrange
    const reported: number = TRAINING_PLACES.filter(
      (place: TrainingPlace) => place.reportUrl !== null,
    ).length;

    // act
    const element: HTMLElement = await render();

    // assert
    expect(element.querySelectorAll('a')).toHaveLength(reported);
  });
});
