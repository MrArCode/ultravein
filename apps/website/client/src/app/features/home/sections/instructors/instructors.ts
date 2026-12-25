import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TEAM_MEMBERS } from '../../../../core/data/team.data';
import { TeamMember } from '../../../../core/models/team-member';

/** Home page section with portraits of the board members and instructors. */
@Component({
  selector: 'uv-instructors',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './instructors.html',
  styleUrl: './instructors.scss',
})
export class Instructors {
  protected readonly members: readonly TeamMember[] = TEAM_MEMBERS.filter(
    (member: TeamMember) => member.photo !== null,
  );
}
