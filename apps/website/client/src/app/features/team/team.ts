import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CourseProgram } from '../courses/course';
import { TeamMember } from '../../core/team/team-member';
import { CoursesService } from '../courses/courses-service';
import { PageMetaService } from '../../core/page-meta-service';
import { TeamService } from '../../core/team/team-service';
import { NewTabLink } from '../../shared/new-tab-link';
import { PageHeader } from '../../shared/page-header/page-header';

/** A team member together with the courses they teach. */
interface MemberProfile {
  readonly member: TeamMember;
  readonly courses: readonly CourseProgram[];
}

@Component({
  selector: 'uv-team-page',
  imports: [NewTabLink, NgOptimizedImage, PageHeader, RouterLink],
  templateUrl: './team.html',
  styleUrl: './team.scss',
})
export class Team {
  private readonly courses: CoursesService = inject(CoursesService);

  private readonly profiles: readonly MemberProfile[] = inject(TeamService)
    .getMembers()
    .map((member: TeamMember): MemberProfile => ({
      member,
      courses: this.courses.getProgramsTaughtBy(member.name),
    }));

  protected readonly withPhoto: readonly MemberProfile[] = this.profiles.filter(
    (profile: MemberProfile) => profile.member.photo !== null,
  );

  protected readonly withoutPhoto: readonly MemberProfile[] = this.profiles.filter(
    (profile: MemberProfile) => profile.member.photo === null,
  );

  constructor() {
    inject(PageMetaService).setDescription(
      'Zespół UltraVein: specjaliści pielęgniarstwa anestezjologicznego i intensywnej opieki, ratownicy medyczni, autorzy publikacji i rekomendacji z zakresu dostępu naczyniowego.',
    );
  }
}
