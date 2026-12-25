import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TeamMember } from '../../../../core/models/team-member';
import { TeamService } from '../../../../core/services/team.service';

/** Home page section with portraits of the board members and instructors. */
@Component({
  selector: 'uv-instructors',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './instructors.html',
  styleUrl: './instructors.scss',
})
export class Instructors {
  protected readonly members: readonly TeamMember[] = inject(TeamService)
    .getMembers()
    .filter((member: TeamMember) => member.photo !== null);
}
