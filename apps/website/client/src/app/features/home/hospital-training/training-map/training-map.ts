import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  input,
  InputSignal,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import {
  TRAINING_PLACES,
  TrainingPhoto,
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
 * Map of Poland with the cities where UltraVein has held trainings. A city with a photo has a small
 * square of it instead of the dot and shows the whole photo in a bubble: the mouse opens it for as
 * long as it points at the city, a click, a tap or the Enter key keeps it open. Screen readers skip
 * the other cities: show the map together with uv-training-places, which lists all of them.
 */
@Component({
  selector: 'uv-training-map',
  templateUrl: './training-map.html',
  styleUrl: './training-map.scss',
  host: {
    // Not pointerdown: a finger that only scrolls the page would close the photo.
    '(document:pointerup)': 'closeFromOutside($event)',
    '(document:keydown.escape)': 'close()',
  },
})
export class TrainingMap {
  readonly places: InputSignal<readonly TrainingPlace[]> =
    input<readonly TrainingPlace[]>(TRAINING_PLACES);

  private readonly host: ElementRef<HTMLElement> = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector: Injector = inject(Injector);
  private photosRequested: boolean = false;

  protected readonly points: Signal<readonly MapPoint[]> = computed(() =>
    this.places().map(toMapPoint),
  );
  protected readonly hasPhotos: Signal<boolean> = computed(() =>
    this.places().some((place: TrainingPlace) => place.photo !== undefined),
  );

  /** City whose photo is shown, or null. */
  protected readonly openCity: WritableSignal<string | null> = signal(null);
  /** True when the photo stays after the mouse has left the city. */
  protected readonly pinned: WritableSignal<boolean> = signal(false);

  protected thumbnailUrl(photo: TrainingPhoto): string {
    return photo.src.replace('/training/', '/training/small/');
  }

  /** Loads the photos once somebody reaches for the map, so the bubbles do not open empty. */
  protected requestPhotos(): void {
    if (this.photosRequested) {
      return;
    }
    this.photosRequested = true;
    for (const place of this.places()) {
      if (place.photo !== undefined) {
        new Image().src = place.photo.src;
      }
    }
  }

  protected enterCity(event: PointerEvent, place: TrainingPlace): void {
    // A finger also enters the city when it only scrolls the page; the photo should open on a tap.
    if (event.pointerType === 'touch' || place.photo === undefined) {
      return;
    }
    if (this.openCity() !== place.city) {
      this.openCity.set(place.city);
      this.pinned.set(false);
    }
  }

  protected leaveCity(event: PointerEvent): void {
    if (event.pointerType !== 'touch' && !this.pinned()) {
      this.close();
    }
  }

  protected toggleCity(place: TrainingPlace): void {
    if (this.openCity() === place.city && this.pinned()) {
      this.close();
      return;
    }
    this.openCity.set(place.city);
    this.pinned.set(true);
    // On a small screen the photo may open past the edge.
    afterNextRender(
      () =>
        this.host.nativeElement.querySelector('.map__bubble')?.scrollIntoView({ block: 'nearest' }),
      { injector: this.injector },
    );
  }

  /** Closes the photo when the keyboard moves on to something else. */
  protected closeOnFocusLeave(event: FocusEvent, place: TrainingPlace): void {
    const pin: HTMLElement = event.currentTarget as HTMLElement;
    const next: EventTarget | null = event.relatedTarget;
    if (this.openCity() === place.city && next instanceof Node && !pin.contains(next)) {
      this.close();
    }
  }

  protected closeFromOutside(event: Event): void {
    const open: Element | null = this.host.nativeElement.querySelector('.map__pin--open');
    if (open !== null && !open.contains(event.target as Node)) {
      this.close();
    }
  }

  protected close(): void {
    this.openCity.set(null);
    this.pinned.set(false);
  }
}
