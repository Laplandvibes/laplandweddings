import type { Evasteasetukset } from './shared/evasteet/asetukset';

/** Sivuston laplandweddings.fi evästeasetukset. Kaikki muu evästelipusta on verkoston yhteistä (src/shared/evasteet). */
export const EVASTEET: Evasteasetukset = {
  avain: 'laplandweddings_cookie_consent',
  ryhmat: [{ tunnus: 'analytics' }, { tunnus: 'marketing' }],
  kaytanto: '/cookie-policy',
  domain: 'laplandweddings.fi',
  palvelut: {
    googleAnalytics: 'G-56L3JN54PG',
    getYourGuide: 'VRMKD7N',
  },
};
