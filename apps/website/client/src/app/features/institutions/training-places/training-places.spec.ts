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
    const missing: string[] = cities.filter((city: string) => !element.textContent.includes(city));

    // assert
    expect(cities).toHaveLength(12);
    expect(missing).toEqual([]);
  });

  it('render_WhenNothingMoreIsKnownAboutCities_NamesThemInOneRow', async () => {
    // arrange
    const described: number = TRAINING_PLACES.filter(
      (place: TrainingPlace) => place.description !== null,
    ).length;

    // act
    const element: HTMLElement = await render();
    const rows: Element[] = Array.from(element.querySelectorAll('li'));

    // assert
    expect(rows).toHaveLength(described + 1);
    expect(rows.at(-1)?.textContent).toContain('Gdańsk, Lublin, Koszalin');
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
