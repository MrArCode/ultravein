/** Delivery format of a course. A hybrid course has both online and on-site days. */
export type CourseFormat = 'stationary' | 'online' | 'hybrid' | 'in-house';

/** Whether participants can currently sign up for a course. */
export type CourseAvailability = 'open' | 'planned' | 'sold-out' | 'on-request' | 'closed';

/** A titled group of topics in a course program. The title is null for a flat list. */
export interface ProgramSection {
  readonly title: string | null;
  readonly items: readonly string[];
}

/** A course as offered in the catalog, independent of its scheduled editions. */
export interface CourseProgram {
  readonly slug: string;
  readonly title: string;
  /** Compact name for lists where the full title does not fit. */
  readonly shortTitle: string;
  /** Browser title and the blue line in search results, with the words people type. */
  readonly searchTitle: string;
  /** Explains the short title in the list of the nearest courses; without it the full title is shown. */
  readonly topic?: string;
  readonly format: CourseFormat;
  /** One or two sentences shown on cards and in page headers. */
  readonly summary: string;
  readonly description: readonly string[];
  readonly audience: readonly string[];
  readonly program: readonly ProgramSection[];
  /** Link to the program as a PDF when the organiser publishes it that way. */
  readonly programPdfUrl: string | null;
  /** Label of the PDF link when the file is something else than a course program. */
  readonly pdfLabel?: string;
  readonly included: readonly string[];
  readonly durationNote: string;
  readonly pricePln: number | null;
  readonly priceNote: string | null;
  /** Educational points granted by the Polish Supreme Council of Nurses and Midwives, if any. */
  readonly educationalPoints: number | null;
  /** Shown when the course grants points but the organiser has not announced how many. */
  readonly educationalPointsNote?: string;
  readonly instructors: readonly string[];
  /** Path to the course photo relative to the public folder. */
  readonly image: string;
  /** Another crop of the photo for the card, when the title there would cover what it shows. */
  readonly cardImage?: string;
  readonly availability: CourseAvailability;
  /** What the organiser has announced about the next edition when it has no date yet. */
  readonly nextDateNote?: string;
  /** Current registration form; null when registration is closed or handled by e-mail. */
  readonly registrationUrl: string | null;
}

/** One day of an edition that takes more than one day. */
export interface CourseDay {
  /** Local date in ISO format (yyyy-MM-dd). */
  readonly date: string;
  readonly timeRange: string;
  readonly location: string;
}

/** A scheduled edition of a course. */
export interface CourseEdition {
  readonly id: string;
  readonly courseSlug: string;
  /** Local date of the (first) course day in ISO format (yyyy-MM-dd). */
  readonly date: string;
  readonly timeRange: string;
  readonly location: string;
  /** All days in date order; set only when the edition takes more than one day. */
  readonly days?: readonly CourseDay[];
}

/** An edition joined with its course, as shown in the calendar. */
export interface AgendaItem {
  readonly edition: CourseEdition;
  readonly program: CourseProgram;
}

/** Human-readable labels for course formats. */
export const COURSE_FORMAT_LABELS: Readonly<Record<CourseFormat, string>> = {
  stationary: 'Stacjonarnie',
  online: 'Online na żywo',
  hybrid: 'Hybrydowo',
  'in-house': 'W placówce',
};

/** Where a course takes place when it has no scheduled edition. */
export const COURSE_PLACE_LABELS: Readonly<Record<CourseFormat, string>> = {
  stationary: 'Warszawa',
  online: 'Online na żywo',
  hybrid: 'Online i Warszawa',
  'in-house': 'W Twojej placówce',
};

/** Human-readable labels for course availability. */
export const COURSE_AVAILABILITY_LABELS: Readonly<Record<CourseAvailability, string>> = {
  open: 'Zapisy otwarte',
  planned: 'Termin do ustalenia',
  'sold-out': 'Brak miejsc',
  'on-request': 'Na zamówienie',
  closed: 'Nabór zakończony',
};
