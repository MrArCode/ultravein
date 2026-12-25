/** A public profile of a team member in a social network. */
export interface ProfileLink {
  readonly network: 'LinkedIn' | 'Instagram';
  readonly url: string;
}

/** An instructor or board member presented on the website. */
export interface TeamMember {
  readonly name: string;
  readonly role: string;
  readonly credentials: string;
  /** Qualifications in a few words, for portrait cards. */
  readonly headline?: string;
  /** Longer biography shown on the team page; null when only the credentials are known. */
  readonly bio: string | null;
  /** Path to the portrait relative to the public folder; null when no portrait is published. */
  readonly photo: string | null;
  readonly profiles?: readonly ProfileLink[];
}
