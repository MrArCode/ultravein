import { Component } from '@angular/core';
import { WORKSHOP_LOCATIONS, WorkshopLocation } from '../../../core/data/workshops.data';
import { NewTabLink } from '../new-tab-link/new-tab-link';

/** Cities and institutions where UltraVein has held trainings, with links to public reports. */
@Component({
  selector: 'uv-training-places',
  imports: [NewTabLink],
  templateUrl: './training-places.html',
  styleUrl: './training-places.scss',
})
export class TrainingPlaces {
  protected readonly places: readonly WorkshopLocation[] = WORKSHOP_LOCATIONS;
}
