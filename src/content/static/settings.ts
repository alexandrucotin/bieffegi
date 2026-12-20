import type { SettingsContent } from '../types';

export const settings: SettingsContent = {
  name: 'Bieffegi S.r.l.',
  address: 'Via Liguria 59, 37060 Lugagnano di Sona (VR)',
  vat: '03989190230',
  phone: '+39 045 60 90 167',
  hours: 'Dal lunedì al venerdì\n8:30 – 12:30 e 14:00 – 18:00',
  emails: [
    { label: 'Ufficio vendite', address: 'sales@bieffegi-srl.it' },
    { label: 'Informazioni generali', address: 'info@bieffegi-srl.it' },
    { label: 'Amministrazione', address: 'amministrazione@bieffegi-srl.it' },
  ],
  instagram: 'https://www.instagram.com/bieffegi_srl/',
  cta: 'Raccontaci il progetto',
  showMissing: true,
};
