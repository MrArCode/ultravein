/** A city where UltraVein has trained medical staff, shown on the map and in the list of places. */
export interface WorkshopLocation {
  readonly city: string;
  readonly latitude: number;
  readonly longitude: number;
  /** Host and time of the training, or what takes place in the city regularly. */
  readonly description: string;
  /** Public report about the training; null when there is none. */
  readonly reportUrl: string | null;
}

/** Only trainings confirmed by a public source or the course calendar; newest first. */
export const WORKSHOP_LOCATIONS: readonly WorkshopLocation[] = [
  {
    city: 'Jelenia Góra',
    latitude: 50.9,
    longitude: 15.74,
    description: 'Wojewódzkie Centrum Szpitalne, październik\u00a02026',
    reportUrl:
      'https://pl.linkedin.com/posts/wojew%C3%B3dzkie-centrum-szpitalne-kotliny-jeleniog%C3%B3rskiej_szkolimy-si%C4%99-dla-naszych-pacjent%C3%B3w-wierzymy-activity-7518223285688635392-5x4c',
  },
  {
    city: 'Krosno',
    latitude: 49.69,
    longitude: 21.77,
    description: 'Instytut Zdrowia PANS, wrzesień\u00a02026',
    reportUrl:
      'https://pans.krosno.pl/pielegniarstwo/nowoczesne-kompetencje-w-praktyce-szkolenie-z-dostepow-naczyniowych-i-ultrasonografii-dla-kadry-dydaktycznej-instytutu-zdrowia-pans-w-krosnie/',
  },
  {
    city: 'Warszawa',
    latitude: 52.23,
    longitude: 21.01,
    description: 'Regularne kursy stacjonarne',
    reportUrl: null,
  },
];
