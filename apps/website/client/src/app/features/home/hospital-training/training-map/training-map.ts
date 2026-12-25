import { Component } from '@angular/core';
import {
  TRAINING_PLACES,
  TrainingPlace,
} from '../../../institutions/training-places/training-places-data';

interface MapPoint extends TrainingPlace {
  readonly x: number;
  readonly y: number;
}

/** Project geographic coordinates onto the bounds of poland-dots.svg. */
function toMapPoint(place: TrainingPlace): MapPoint {
  const west: number = 13.6;
  const east: number = 24.6;
  const north: number = 55.2;
  const south: number = 48.8;
  return {
    ...place,
    x: ((place.longitude - west) / (east - west)) * 100,
    y: ((north - place.latitude) / (north - south)) * 100,
  };
}

/**
 * Map of Poland with the cities where UltraVein has held trainings. Hidden from screen readers:
 * show it together with uv-training-places, which lists the same cities.
 */
@Component({
  selector: 'uv-training-map',
  templateUrl: './training-map.html',
  styleUrl: './training-map.scss',
})
export class TrainingMap {
  protected readonly points: readonly MapPoint[] = TRAINING_PLACES.map(toMapPoint);
}
