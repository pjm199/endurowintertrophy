/**
 * Global, non-event-specific facts. Every value here was taken from the
 * official site or regulations (see docs/01-audit.md). Edit here, not in components.
 */
export const site = {
  name: 'Enduro Winter Trophy',
  shortName: 'EWT',
  season: 2026,
  foundedYear: 2016,
  url: 'https://endurowintertrophy.it',
  email: 'info@endurowintertrophy.it',
  organizer: 'A.s.d. Stai Fuori',
  contacts: [
    // First names only, as on the current contact page.
    { name: 'Nicola', phone: '+39 348 221 4890', tel: '+393482214890' },
    { name: 'Mirko', phone: '+39 370 129 3977', tel: '+393701293977' },
  ],
  /** Reference number for e-bike motor questions (from /ebike page). */
  ebikePhone: { phone: '+39 348 221 4890', tel: '+393482214890' },
  social: {
    facebook: 'https://www.facebook.com/ENDUROWINTERTROPHY',
    instagram: 'https://www.instagram.com/endurowintertrophy',
    youtube: 'https://www.youtube.com/channel/UCtoTmeRQq3y4p3FCNsV8vYA',
  },
  endu: 'https://www.endu.net/',
  forms: {
    gazebo: 'https://forms.cloud.microsoft/e/6HPpmEVNzS',
    ebikeCompliance: 'https://drive.google.com/file/d/1RCf27gePH6dqarlIjUYOdxNpkFG2DUph/view?usp=sharing',
    actionCam: 'https://drive.google.com/file/d/1dttpzVHK1oJG-MQ0qfLLaatUcIeh3QcL/view?usp=sharing',
  },
  fci: {
    regulations: 'https://www.federciclismo.it/fuoristrada/fuoristradaregolamenti/',
    ebikeMotors:
      'https://www.federciclismo.it/comunicati-a/lista-motori-approvati-uci-dichiarazione-di-conformita-epac-uci/',
  },
  legal: {
    cookie: 'https://app.legalblink.it/api/documents/69a37612a7fd50002304e601/cookie-policy-it',
    privacy:
      'https://app.legalblink.it/api/documents/69a37612a7fd50002304e601/privacy-policy-per-siti-web-o-e-commerce-it',
  },
  /** Standard fees from Regolamento art. 5–6 and the entries page. */
  fees: {
    adult: 55,
    youth: 40,
    unlicensed: 80,
    dayLicence: 25,
  },
  timing: 'EvoData',
} as const;

/** Season-long standings documents (championship classification after the latest round). */
export const standings = {
  updatedAfter: { it: 'dopo RD#4 Varese Ligure', en: 'after RD#4 Varese Ligure' },
  docs: [
    { key: 'overall', label: { it: 'Assoluta maschile', en: 'Overall – men' }, file: '/documenti/classifiche-2026/campionato-assoluta-dopo-rd4.pdf' },
    { key: 'women', label: { it: 'Assoluta femminile', en: 'Overall – women' }, file: '/documenti/classifiche-2026/campionato-assoluta-femminile-dopo-rd4.pdf' },
    { key: 'ebike', label: { it: 'Assoluta e-bike', en: 'Overall – e-bike' }, file: '/documenti/classifiche-2026/campionato-assoluta-ebike-dopo-rd4.pdf' },
    { key: 'ebike-women', label: { it: 'Assoluta e-bike femminile', en: 'Overall – e-bike women' }, file: '/documenti/classifiche-2026/campionato-assoluta-ebike-femminile-dopo-rd3.pdf', note: { it: 'aggiornata dopo RD#3', en: 'updated after RD#3' } },
    { key: 'categories', label: { it: 'Categorie', en: 'Categories' }, file: '/documenti/classifiche-2026/campionato-categorie-dopo-rd4.pdf' },
    { key: 'teams', label: { it: 'Squadre', en: 'Teams' }, file: '/documenti/classifiche-2026/campionato-team-dopo-rd4.pdf' },
  ],
} as const;

/** Points per finishing position (Regolamento art. 14). */
export const pointsTable = [200, 160, 140, 125, 110, 95, 90, 85, 80, 75, 70] as const;
