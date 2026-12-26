import { Component } from '@angular/core';
import { TRAINING_PLACES, TrainingPlace } from './training-places-data';
import { NewTabLink } from '../../../shared/new-tab-link';

/** Cities and institutions where UltraVein has held trainings, with links to public reports. */
@Component({
  selector: 'uv-training-places',
  imports: [NewTabLink],
  templateUrl: './training-places.html',
  styleUrl: './training-places.scss',
})
export class TrainingPlaces {
  protected readonly places: readonly TrainingPlace[] = TRAINING_PLACES.filter(
    (place: TrainingPlace) => place.description !== null,
  );
  /** Cities with nothing more to say about them, named in one line. */
  protected readonly otherCities: string = TRAINING_PLACES.filter(
    (place: TrainingPlace) => place.description === null,
  )
    .map((place: TrainingPlace) => place.city)
    .join(', ');
}
