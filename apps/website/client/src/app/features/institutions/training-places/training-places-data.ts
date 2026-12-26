/**
 * A photo from a training, shown over the map: 720 x 480 px, WebP, in public/images/training.
 * A square of 96 x 96 px with the same name lies in the folder "small" next to it.
 */
export interface TrainingPhoto {
  /** Path like those of the other pictures: from the public folder, without a slash in front. */
  readonly src: string;
  /** What the photo shows, for people who do not see it. */
  readonly alt: string;
}

/** A city where UltraVein has trained medical staff, shown on the map and in the list of places. */
export interface TrainingPlace {
  readonly city: string;
  readonly latitude: number;
  readonly longitude: number;
  /** Side of the dot or the small photo where the name of the city fits on the map. */
  readonly nameSide: 'left' | 'right' | 'top' | 'bottom';
  /** Host and time of the training, or what takes place in the city regularly; null when unknown. */
  readonly description: string | null;
  /** Public report about the training; null when there is none. */
  readonly reportUrl: string | null;
  /** Replaces the dot on the map and opens when somebody points at the city or taps it. */
  readonly photo?: TrainingPhoto;
}

/** Only cities confirmed by UltraVein; first those with a description, the newest on top. */
export const TRAINING_PLACES: readonly TrainingPlace[] = [
  {
    city: 'Jelenia Góra',
    latitude: 50.9,
    longitude: 15.74,
    nameSide: 'right',
    description: 'Wojewódzkie Centrum Szpitalne, październik\u00a02026',
    reportUrl:
      'https://pl.linkedin.com/posts/wojew%C3%B3dzkie-centrum-szpitalne-kotliny-jeleniog%C3%B3rskiej_szkolimy-si%C4%99-dla-naszych-pacjent%C3%B3w-wierzymy-activity-7518223285688635392-5x4c',
    photo: {
      src: 'images/training/jelenia-gora.webp',
      alt: 'Uczestnicy szkolenia w szpitalu w Jeleniej Górze z certyfikatami',
    },
  },
  {
    city: 'Krosno',
    latitude: 49.69,
    longitude: 21.77,
    nameSide: 'right',
    description: 'Instytut Zdrowia PANS, wrzesień\u00a02026',
    reportUrl:
      'https://pans.krosno.pl/pielegniarstwo/nowoczesne-kompetencje-w-praktyce-szkolenie-z-dostepow-naczyniowych-i-ultrasonografii-dla-kadry-dydaktycznej-instytutu-zdrowia-pans-w-krosnie/',
    photo: {
      src: 'images/training/krosno.webp',
      alt: 'Uczestnicy szkolenia w Krośnie z certyfikatami',
    },
  },
  {
    city: 'Warszawa',
    latitude: 52.23,
    longitude: 21.01,
    nameSide: 'left',
    description: 'Regularne kursy stacjonarne',
    reportUrl: null,
    photo: {
      src: 'images/training/warszawa.webp',
      alt: 'Uczestnicy kursu UltraVein w Warszawie w sali szkoleniowej',
    },
  },
  {
    city: 'Gdańsk',
    latitude: 54.35,
    longitude: 18.65,
    nameSide: 'top',
    description: null,
    reportUrl: null,
    photo: {
      src: 'images/training/gdansk.webp',
      alt: 'Uczestnicy szkolenia w Gdańsku z certyfikatami, na stole zestawy do ćwiczeń',
    },
  },
  {
    city: 'Lublin',
    latitude: 51.25,
    longitude: 22.57,
    nameSide: 'right',
    description: null,
    reportUrl: null,
    photo: {
      src: 'images/training/lublin.webp',
      alt: 'Uczestnicy szkolenia dla weterynarzy w Lublinie z certyfikatami',
    },
  },
  {
    city: 'Koszalin',
    latitude: 54.19,
    longitude: 16.17,
    nameSide: 'left',
    description: null,
    reportUrl: null,
    photo: {
      src: 'images/training/koszalin.webp',
      alt: 'Uczestnicy kursu IV PRO w Koszalinie z certyfikatami',
    },
  },
  {
    city: 'Katowice',
    latitude: 50.26,
    longitude: 19.02,
    nameSide: 'right',
    description: null,
    reportUrl: null,
    photo: {
      src: 'images/training/katowice.webp',
      alt: 'Uczestnicy szkolenia w Katowicach z certyfikatami',
    },
  },
  {
    city: 'Łomża',
    latitude: 53.18,
    longitude: 22.06,
    nameSide: 'left',
    description: null,
    reportUrl: null,
    photo: {
      src: 'images/training/lomza.webp',
      alt: 'Uczestnicy szkolenia dla Akademii Łomżyńskiej z certyfikatami',
    },
  },
  {
    city: 'Olsztyn',
    latitude: 53.78,
    longitude: 20.48,
    nameSide: 'right',
    description: null,
    reportUrl: null,
  },
  {
    city: 'Białystok',
    latitude: 53.13,
    longitude: 23.16,
    nameSide: 'bottom',
    description: null,
    reportUrl: null,
  },
  {
    city: 'Elbląg',
    latitude: 54.16,
    longitude: 19.4,
    nameSide: 'right',
    description: null,
    reportUrl: null,
  },
  {
    city: 'Bydgoszcz',
    latitude: 53.12,
    longitude: 18.01,
    nameSide: 'left',
    description: null,
    reportUrl: null,
  },
];
