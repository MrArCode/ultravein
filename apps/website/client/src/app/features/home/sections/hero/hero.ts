import { NgOptimizedImage } from '@angular/common';
import { afterNextRender, Component, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../../../shared/ui/icon/icon';

interface WorkshopPhoto {
  readonly src: string;
  readonly alt: string;
  /** Part of the photo kept in view when it is cropped (CSS object-position). */
  readonly focus: string;
}

@Component({
  selector: 'uv-hero',
  imports: [Icon, NgOptimizedImage, RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly photos: readonly WorkshopPhoto[] = [
    {
      src: 'images/hero/workshop-room.webp',
      alt: 'Uczestnicy warsztatów ćwiczą przy stole pod okiem instruktora',
      focus: '30% 45%',
    },
    {
      src: 'images/hero/workshop-instructor.webp',
      alt: 'Instruktor Maciej Latos podczas warsztatów',
      focus: 'center 22%',
    },
    {
      src: 'images/hero/workshop-vr-goggles.webp',
      alt: 'Instruktor Artur Szymczak ćwiczy kaniulację w goglach VR',
      focus: 'center 21%',
    },
  ];
  protected readonly index: WritableSignal<number> = signal(0);

  constructor() {
    // The other photos load after the page itself, so the arrows switch them without a delay.
    afterNextRender(() => {
      if (document.readyState === 'complete') {
        this.preloadPhotos();
      } else {
        window.addEventListener('load', () => this.preloadPhotos(), { once: true });
      }
    });
  }

  protected changePhoto(step: number): void {
    const count: number = this.photos.length;
    this.index.update((current: number) => (current + step + count) % count);
  }

  private preloadPhotos(): void {
    for (const photo of this.photos.slice(1)) {
      new Image().src = photo.src;
    }
  }
}
