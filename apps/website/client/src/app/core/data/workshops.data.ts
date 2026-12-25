/** One featured workshop per city, independent of the upcoming course schedule. */
export interface WorkshopLocation {
  readonly city: string;
  readonly latitude: number;
  readonly longitude: number;
  readonly title: string;
  readonly description: string;
  readonly dateLabel?: string;
  readonly courseSlug?: string;
  readonly reportUrl?: string;
  readonly example?: boolean;
}

export const WORKSHOP_LOCATIONS: readonly WorkshopLocation[] = [
  {
    city: 'Krosno',
    latitude: 49.69,
    longitude: 21.77,
    dateLabel: '11–12 września 2026',
    title: 'Dostęp naczyniowy pod kontrolą USG',
    description:
      'Wykładowcy Instytutu Zdrowia PANS w Krośnie ćwiczyli obrazowanie naczyń i uzyskiwanie dostępu naczyniowego pod kontrolą USG.',
    reportUrl:
      'https://pans.krosno.pl/pielegniarstwo/nowoczesne-kompetencje-w-praktyce-szkolenie-z-dostepow-naczyniowych-i-ultrasonografii-dla-kadry-dydaktycznej-instytutu-zdrowia-pans-w-krosnie/',
  },
  {
    city: 'Jelenia Góra',
    latitude: 50.9,
    longitude: 15.74,
    dateLabel: 'Siedziba placówki · 16 października 2026',
    title: 'Warsztaty dla zespołu infuzyjnego',
    description:
      'Artur Szymczak i Marta Jurkiewicz poprowadzili zajęcia dla zespołu Wojewódzkiego Centrum Szpitalnego Kotliny Jeleniogórskiej.',
    reportUrl:
      'https://pl.linkedin.com/posts/wojew%C3%B3dzkie-centrum-szpitalne-kotliny-jeleniog%C3%B3rskiej_szkolimy-si%C4%99-dla-naszych-pacjent%C3%B3w-wierzymy-activity-7518223285688635392-5x4c',
  },
  {
    // Archived edition ratowac-czy-usuwac-2026-11-07 in courses.data.ts.
    city: 'Warszawa',
    latitude: 52.23,
    longitude: 21.01,
    dateLabel: 'Termin archiwalny · 7 listopada 2026',
    title: 'Ratować czy usuwać?',
    description:
      'Warsztaty o rozpoznawaniu powikłań dostępu naczyniowego i podejmowaniu decyzji o utrzymaniu lub usunięciu cewnika.',
    courseSlug: 'ratowac-czy-usuwac',
  },
];

/** Illustrative stops for the local design preview only. */
export const EXAMPLE_LOCATIONS: readonly WorkshopLocation[] = [
  {
    city: 'Kraków',
    latitude: 50.06,
    longitude: 19.94,
    example: true,
    title: 'Midline Basic',
    description:
      'Ćwiczenia z wprowadzania i pielęgnacji cewników pośrednich na fantomach naczyniowych.',
    courseSlug: 'midline-basic-w-placowce',
  },
  {
    city: 'Poznań',
    latitude: 52.41,
    longitude: 16.93,
    example: true,
    title: 'Central Line Care',
    description:
      'Praca w małych grupach nad pielęgnacją dostępu centralnego i obsługą linii infuzyjnej.',
    courseSlug: 'central-line-care',
  },
  {
    city: 'Szczecin',
    latitude: 53.43,
    longitude: 14.55,
    example: true,
    title: 'IV PRO',
    description:
      'Dobór naczyń, praca z aparatem USG oraz zakładanie krótkich i długich kaniul obwodowych.',
    courseSlug: 'iv-pro-kaniulacja-naczyn-obwodowych',
  },
  {
    city: 'Gdańsk',
    latitude: 54.35,
    longitude: 18.65,
    example: true,
    title: 'Kaniulacja pod kontrolą USG',
    description: 'Warsztaty z obrazowania naczyń i prowadzenia igły pod kontrolą ultrasonografii.',
    courseSlug: 'kaniulacja-pod-kontrola-usg-cewniki-posrednie',
  },
  {
    city: 'Białystok',
    latitude: 53.13,
    longitude: 23.17,
    example: true,
    title: 'Opieka nad dostępem naczyniowym',
    description:
      'Codzienna obsługa dostępów średnio- i długoterminowych oraz omawianie przypadków z oddziału.',
    courseSlug: 'obsluga-dostepow-srednio-i-dlugoterminowych',
  },
];
