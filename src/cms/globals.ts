import type { Field, GlobalConfig } from 'payload';
import { isLoggedIn, publishedOrLoggedIn } from './access';
import { sections } from './blocks';
import { body, link, photo, seo, title } from './fields';
import { refreshAfterGlobalChange } from './hooks';
import { previewOptions } from './preview';

const lead: Field = { name: 'lead', type: 'textarea', label: 'Testo sotto il titolo' };

function page(
  slug: string,
  label: string,
  path: string,
  opening: Field[],
  withSections = true,
): GlobalConfig {
  return {
    slug,
    label,
    admin: { group: 'Pagine', ...previewOptions(path) },
    access: { read: publishedOrLoggedIn, update: isLoggedIn },
    versions: { drafts: { autosave: { interval: 800 } }, max: 30 },
    hooks: { afterChange: [refreshAfterGlobalChange] },
    fields: [
      {
        type: 'tabs',
        tabs: [
          { label: 'Apertura', fields: opening },
          ...(withSections ? [{ label: 'Sezioni', fields: [sections] }] : []),
          { label: 'Google', fields: [seo] },
        ],
      },
    ],
  };
}

const family = (name: string, label: string): Field => ({
  name,
  type: 'group',
  label,
  fields: [
    { name: 'name', type: 'text', label: 'Nome', required: true },
    {
      name: 'homeText',
      type: 'textarea',
      label: 'Testo nella home',
      admin: { description: 'Il nome della macchina principale viene aggiunto davanti in grassetto.' },
    },
  ],
});

export const Home = page('home', 'Home', '/', [
  {
    name: 'motto',
    type: 'array',
    label: 'Motto',
    labels: { singular: 'Parola', plural: 'Parole' },
    minRows: 3,
    maxRows: 3,
    admin: { description: 'Tre parole: schizzo, disegno tecnico, macchina.' },
    fields: [{ name: 'word', type: 'text', label: 'Parola', required: true }, body()],
  },
  { name: 'hint', type: 'text', label: 'Invito a scorrere' },
  { name: 'familiesTitle', type: 'text', label: 'Titolo delle famiglie' },
  {
    name: 'number',
    type: 'group',
    label: 'Numero a tutto schermo',
    fields: [{ name: 'value', type: 'number', label: 'Numero', required: true }, body(), photo(), link()],
  },
  { name: 'closing', type: 'group', label: 'Chiusura con il logo', fields: [title, body()] },
]);

export const MachinesPage = page('machinesPage', 'Macchine', '/macchine', [
  title,
  lead,
  { name: 'allLabel', type: 'text', label: 'Filtro per vedere tutte' },
  family('blow', 'Soffiaggio'),
  family('print', 'Serigrafia'),
  family('pack', 'Confezionamento'),
]);

export const Design = page('design', 'Progettazione per terzi', '/progettazione', [title, lead]);

export const Company = page('company', 'Azienda', '/azienda', [title, lead]);

export const Contact = page(
  'contact',
  'Contatti',
  '/contatti',
  [
    title,
    lead,
    { name: 'needs', type: 'text', hasMany: true, label: 'Risposte a “Cosa devi fare?”' },
    { name: 'materials', type: 'text', hasMany: true, label: 'Risposte a “Con che materiale?”' },
    { name: 'pieceExample', type: 'text', label: 'Esempio di pezzo' },
    { name: 'note', type: 'textarea', label: 'Nota sotto il pulsante' },
    { name: 'callTitle', type: 'text', label: 'Titolo dei recapiti' },
  ],
  false,
);

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Dati dell’azienda',
  admin: { group: 'Impostazioni' },
  access: { read: () => true, update: isLoggedIn },
  hooks: { afterChange: [refreshAfterGlobalChange] },
  fields: [
    { name: 'name', type: 'text', label: 'Ragione sociale', required: true },
    { name: 'address', type: 'text', label: 'Indirizzo', required: true },
    { name: 'vat', type: 'text', label: 'Partita IVA', required: true },
    { name: 'phone', type: 'text', label: 'Telefono', required: true },
    { name: 'hours', type: 'textarea', label: 'Orari' },
    {
      name: 'emails',
      type: 'array',
      label: 'Email',
      labels: { singular: 'Email', plural: 'Email' },
      required: true,
      minRows: 1,
      admin: { description: 'La prima riceve le richieste preparate dal sito.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', label: 'Ufficio', required: true },
            { name: 'address', type: 'email', label: 'Indirizzo', required: true },
          ],
        },
      ],
    },
    { name: 'instagram', type: 'text', label: 'Instagram' },
    { name: 'cta', type: 'text', label: 'Testo del pulsante principale', required: true },
    {
      name: 'showMissing',
      type: 'checkbox',
      label: 'Mostra i dati da completare',
      defaultValue: true,
      admin: {
        description:
          'Finché è attivo il sito chiede a Google di non indicizzarlo. Disattivalo quando i dati sono completi: le righe senza valore spariscono.',
      },
    },
  ],
};
