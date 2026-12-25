import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** A reason to choose UltraVein trainings. */
interface Highlight {
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'uv-about',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './teaching-approach.html',
  styleUrl: './teaching-approach.scss',
})
export class About {
  protected readonly highlights: readonly Highlight[] = [
    {
      title: 'Symulacja medyczna',
      description: 'Pod kontrolą USG ćwiczysz wkłucia na fantomach naczyniowych.',
    },
    {
      title: 'Małe grupy',
      description: 'Instruktor obserwuje Twoją technikę i podpowiada, co poprawić.',
    },
    {
      title: 'Aktualne wytyczne',
      description: 'Wspólnie omawiamy, jak stosować zalecenia na oddziale.',
    },
  ];
}
