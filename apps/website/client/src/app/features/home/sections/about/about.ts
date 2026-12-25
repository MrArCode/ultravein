import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TEAM_MEMBERS } from '../../../../core/data/team.data';
import { TeamMember } from '../../../../core/models/team-member';

/** A reason to choose UltraVein trainings. */
interface Highlight {
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'uv-about',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.scss',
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

  protected readonly portraits: readonly TeamMember[] = TEAM_MEMBERS.filter(
    (member: TeamMember) => member.photo !== null,
  );
}
