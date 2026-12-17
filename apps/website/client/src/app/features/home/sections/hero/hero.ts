import { NgOptimizedImage } from '@angular/common';
import { Component, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../../../shared/ui/icon/icon';

interface WorkshopPhoto {
  readonly src: string;
  readonly alt: string;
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
      src: 'images/hero-cannulation.webp',
      alt: 'Wprowadzanie cewnika naczyniowego w warunkach jałowych',
    },
    {
      src: 'images/workshop-ultrasound.webp',
      alt: 'Ćwiczenia z obrazowania naczyń aparatem USG',
    },
    {
      src: 'images/courses/workshop-vr.webp',
      alt: 'Ćwiczenia z symulatorem kaniulacji',
    },
  ];
  protected readonly index: WritableSignal<number> = signal(0);

  protected changePhoto(step: number): void {
    const count: number = this.photos.length;
    this.index.update((current: number) => (current + step + count) % count);
  }
}
