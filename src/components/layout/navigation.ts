export const NAVIGATION = [
  { label: 'Macchine', href: '/macchine' },
  { label: 'Progettazione per terzi', href: '/progettazione' },
  { label: 'Azienda', href: '/azienda' },
  { label: 'Contatti', href: '/contatti' },
];

export const phoneHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;
