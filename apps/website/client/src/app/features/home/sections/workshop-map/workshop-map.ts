import { Component, computed, isDevMode, Signal, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  EXAMPLE_LOCATIONS,
  WORKSHOP_LOCATIONS,
  WorkshopLocation,
} from '../../../../core/data/workshops.data';
import { Icon } from '../../../../shared/ui/icon/icon';
import { HospitalCta } from '../hospital-cta/hospital-cta';

interface MapPoint extends WorkshopLocation {
  readonly x: number;
  readonly y: number;
}

/** Project geographic coordinates onto the bounds of poland-dots.svg. */
function toMapPoint(place: WorkshopLocation): MapPoint {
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

@Component({
  selector: 'uv-workshop-map',
  imports: [HospitalCta, Icon, RouterLink],
  templateUrl: './workshop-map.html',
  styleUrl: './workshop-map.scss',
})
export class WorkshopMap {
  protected readonly points: readonly MapPoint[] = [
    ...WORKSHOP_LOCATIONS,
    ...(isDevMode() ? EXAMPLE_LOCATIONS : []),
  ].map(toMapPoint);
  protected readonly hasExamples: boolean = this.points.some((point: MapPoint) => point.example);
  protected readonly selectedIndex: WritableSignal<number> = signal(0);
  protected readonly selected: Signal<MapPoint> = computed(() => this.points[this.selectedIndex()]);

  protected selectLocation(index: number, details: HTMLElement): void {
    this.selectedIndex.set(index);
    // On small screens the report can sit below the visible part of the map.
    details.scrollIntoView?.({ block: 'nearest' });
  }

  protected changeLocation(step: number): void {
    const count: number = this.points.length;
    this.selectedIndex.update((index: number) => (index + step + count) % count);
  }
}
