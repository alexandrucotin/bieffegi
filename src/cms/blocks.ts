import type { Block, Field } from 'payload';
import { background, body, link, photo, title } from './fields';

/** Sections an editor can add, remove and reorder on every page. */

const stats: Block = {
  slug: 'stats',
  interfaceName: 'StatsBlock',
  labels: { singular: 'Numeri', plural: 'Numeri' },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Numeri',
      labels: { singular: 'Numero', plural: 'Numeri' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'value', type: 'text', label: 'Numero', required: true },
            { name: 'label', type: 'text', label: 'Descrizione', required: true },
          ],
        },
      ],
    },
  ],
};

const media: Block = {
  slug: 'mediaText',
  interfaceName: 'MediaTextBlock',
  labels: { singular: 'Testo e foto', plural: 'Testi e foto' },
  fields: [
    title,
    body('Lascia una riga vuota per iniziare un nuovo paragrafo.'),
    photo(),
    {
      type: 'row',
      fields: [
        { name: 'largeTitle', type: 'checkbox', label: 'Titolo grande sopra la foto' },
        { name: 'photoRight', type: 'checkbox', label: 'Foto a destra' },
      ],
    },
    background(),
    link(),
  ],
};

const steps: Block = {
  slug: 'steps',
  interfaceName: 'StepsBlock',
  labels: { singular: 'Passi', plural: 'Passi' },
  fields: [
    title,
    {
      name: 'items',
      type: 'array',
      label: 'Passi',
      labels: { singular: 'Passo', plural: 'Passi' },
      fields: [title, body()],
    },
  ],
};

const specs: Block = {
  slug: 'specs',
  interfaceName: 'SpecsBlock',
  labels: { singular: 'Scheda tecnica', plural: 'Schede tecniche' },
  fields: [
    title,
    {
      name: 'rows',
      type: 'array',
      label: 'Righe',
      labels: { singular: 'Riga', plural: 'Righe' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', label: 'Caratteristica', required: true },
            {
              name: 'value',
              type: 'text',
              label: 'Valore',
              admin: { description: 'Vuoto: dato da completare.' },
            },
          ],
        },
      ],
    },
  ],
};

const comparison: Block = {
  slug: 'comparison',
  interfaceName: 'ComparisonBlock',
  labels: { singular: 'Tabella di confronto', plural: 'Tabelle di confronto' },
  fields: [
    title,
    body(),
    { name: 'columns', type: 'text', hasMany: true, label: 'Colonne' },
    {
      name: 'rows',
      type: 'array',
      label: 'Righe',
      labels: { singular: 'Riga', plural: 'Righe' },
      fields: [
        { name: 'name', type: 'text', label: 'Caratteristica', required: true },
        { name: 'values', type: 'text', hasMany: true, label: 'Valori, uno per colonna' },
      ],
    },
  ],
};

const statement: Block = {
  slug: 'statement',
  interfaceName: 'StatementBlock',
  labels: { singular: 'Frase in evidenza', plural: 'Frasi in evidenza' },
  fields: [title, body(), background('brand'), link('Pulsante'), link('Secondo link', 'secondLink')],
};

const list: Block = {
  slug: 'list',
  interfaceName: 'ListBlock',
  labels: { singular: 'Elenco', plural: 'Elenchi' },
  fields: [
    title,
    {
      name: 'layout',
      type: 'select',
      label: 'Aspetto',
      required: true,
      defaultValue: 'rows',
      options: [
        { label: 'Righe', value: 'rows' },
        { label: 'Due colonne', value: 'grid' },
      ],
    },
    background(),
    {
      name: 'items',
      type: 'array',
      label: 'Voci',
      labels: { singular: 'Voce', plural: 'Voci' },
      fields: [title, body()],
    },
  ],
};

const bigNumber: Block = {
  slug: 'bigNumber',
  interfaceName: 'BigNumberBlock',
  labels: { singular: 'Numero gigante', plural: 'Numeri giganti' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'value', type: 'number', label: 'Numero', required: true },
        { name: 'unit', type: 'text', label: 'Unità' },
      ],
    },
    title,
    body(),
  ],
};

const cards = (singular: string, plural: string): Field => ({
  name: 'items',
  type: 'array',
  label: plural,
  labels: { singular, plural },
  fields: [title, body(), photo()],
});

const columns: Block = {
  slug: 'columns',
  interfaceName: 'ColumnsBlock',
  labels: { singular: 'Colonne con foto', plural: 'Colonne con foto' },
  fields: [cards('Colonna', 'Colonne')],
};

const story: Block = {
  slug: 'story',
  interfaceName: 'StoryBlock',
  labels: { singular: 'Storia a tappe', plural: 'Storie a tappe' },
  fields: [title, cards('Tappa', 'Tappe')],
};

const fullPhoto: Block = {
  slug: 'fullPhoto',
  interfaceName: 'FullPhotoBlock',
  labels: { singular: 'Foto a tutta pagina', plural: 'Foto a tutta pagina' },
  fields: [photo()],
};

const clients: Block = {
  slug: 'clients',
  interfaceName: 'ClientsBlock',
  labels: { singular: 'Clienti', plural: 'Clienti' },
  fields: [title, { name: 'names', type: 'text', hasMany: true, label: 'Nomi' }],
};

export const sections: Field = {
  name: 'sections',
  type: 'blocks',
  label: 'Sezioni',
  labels: { singular: 'Sezione', plural: 'Sezioni' },
  blocks: [
    stats,
    media,
    steps,
    specs,
    comparison,
    statement,
    list,
    bigNumber,
    columns,
    story,
    fullPhoto,
    clients,
  ],
};
