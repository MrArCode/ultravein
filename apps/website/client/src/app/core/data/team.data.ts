import { TeamMember } from '../models/team-member';

/** Board members and instructors, as presented on the current website. */
export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    name: 'Artur Szymczak',
    role: 'Prezes Zarządu',
    headline: 'Ratownik medyczny, magister pielęgniarstwa',
    credentials:
      'Były żołnierz, ratownik medyczny, magister pielęgniarstwa, specjalista w dziedzinie pielęgniarstwa anestezjologicznego i intensywnej opieki',
    bio: null,
    photo: 'images/team/artur-szymczak.webp',
    profiles: [
      { network: 'LinkedIn', url: 'https://www.linkedin.com/in/artur-szymczak-3a1b16111/' },
      { network: 'Instagram', url: 'https://www.instagram.com/artur_szymczak_/' },
    ],
  },
  {
    name: 'Maciej Latos',
    role: 'Członek Zarządu',
    headline: 'Dr n. med. i n. o zdr., certyfikat\u00a0VA-\u2060BC™',
    credentials:
      'Dr n. med. i n. o zdr., magister pielęgniarstwa, specjalista pielęgniarstwa anestezjologicznego i intensywnej opieki, Vascular Access Board Certified (VA-\u2060BC™)',
    bio: 'Członek Infusion Nurses Society, Association for Vascular Access oraz Global Vascular Access Network (GloVANet/WoCoVA). Przewodniczący Grupy Roboczej „Bezpieczny Dostęp Naczyniowy” Rady Ekspertów Koalicji na Rzecz Bezpieczeństwa Szpitali. Redaktor czasopisma European Journal of Infusion Nursing.',
    photo: 'images/team/maciej-latos.webp',
    profiles: [
      { network: 'LinkedIn', url: 'https://www.linkedin.com/in/maciej-latos-112266142/' },
      { network: 'Instagram', url: 'https://www.instagram.com/maciej_latos/' },
    ],
  },
  {
    name: 'Marceli Solecki',
    role: 'Członek Zarządu',
    headline: 'Magister pielęgniarstwa, ratownik medyczny',
    credentials:
      'Magister pielęgniarstwa, ratownik medyczny, specjalista w dziedzinie pielęgniarstwa anestezjologicznego i intensywnej opieki',
    bio: null,
    photo: 'images/team/marceli-solecki.webp',
    profiles: [
      { network: 'LinkedIn', url: 'https://www.linkedin.com/in/marceli-solecki-376ba7266/' },
      { network: 'Instagram', url: 'https://www.instagram.com/marceli_solecki/' },
    ],
  },
  {
    name: 'Gabriela Świętochowska-Tauz',
    role: 'Instruktor',
    headline: 'Specjalistka pielęgniarstwa anestezjologicznego i intensywnej opieki',
    credentials:
      'Magister pielęgniarstwa, specjalista w dziedzinie pielęgniarstwa anestezjologicznego i intensywnej opieki',
    bio: null,
    photo: 'images/team/gabriela-swietochowska-tauz.webp',
    profiles: [{ network: 'Instagram', url: 'https://www.instagram.com/gswietochowska/' }],
  },
  {
    name: 'Bartosz Sadownik',
    role: 'Instruktor',
    credentials:
      'Współautor książek „Dostępy naczyniowe w praktyce klinicznej” (PZWL\u00a02022) i „Cewniki pośrednie i długie kaniule dożylne w praktyce klinicznej” (PZWL\u00a02025)',
    bio: null,
    photo: null,
  },
  {
    name: 'Natalia Sak-Dankosky',
    role: 'Instruktor',
    credentials: 'Współautorka książki „Dostępy naczyniowe w praktyce klinicznej” (PZWL\u00a02022)',
    bio: null,
    photo: null,
  },
  {
    name: 'Izabela Gosławska',
    role: 'Instruktor',
    credentials: '',
    bio: null,
    photo: null,
  },
  {
    name: 'Robert Becler',
    role: 'Instruktor',
    credentials: '',
    bio: null,
    photo: null,
  },
];
