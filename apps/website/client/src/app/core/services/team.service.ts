import { Injectable } from '@angular/core';
import { TEAM_MEMBERS } from '../data/team.data';
import { TeamMember } from '../models/team-member';

/** Access to the board members and instructors. Backed by static data for now, like the courses. */
@Injectable({ providedIn: 'root' })
export class TeamService {
  /** Board members first, then the instructors. */
  getMembers(): readonly TeamMember[] {
    return TEAM_MEMBERS;
  }

  getMember(name: string): TeamMember | undefined {
    return TEAM_MEMBERS.find((member: TeamMember) => member.name === name);
  }
}
