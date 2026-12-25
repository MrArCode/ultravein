import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, input, InputSignal, Signal } from '@angular/core';
import { TeamMember } from '../../../../core/models/team-member';
import { TeamService } from '../../../../core/services/team.service';
import { Icon } from '../../../../shared/ui/icon/icon';

/** An instructor as shown on the course page: a team member when known, otherwise just a name. */
interface Instructor {
  readonly name: string;
  /** Medical qualification; the function in the company when it is the only thing known. */
  readonly headline: string | null;
  readonly photo: string | null;
}

/** People who teach a course, with their portraits and qualifications. */
@Component({
  selector: 'uv-course-instructors',
  imports: [Icon, NgOptimizedImage],
  templateUrl: './course-instructors.html',
  styleUrl: './course-instructors.scss',
})
export class CourseInstructors {
  readonly names: InputSignal<readonly string[]> = input.required<readonly string[]>();

  private readonly team: TeamService = inject(TeamService);

  protected readonly instructors: Signal<readonly Instructor[]> = computed(() =>
    this.names().map((name: string): Instructor => {
      const member: TeamMember | undefined = this.team.getMember(name);
      return {
        name,
        headline: member?.headline ?? member?.role ?? null,
        photo: member?.photo ?? null,
      };
    }),
  );
}
