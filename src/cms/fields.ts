import type { Field, GroupField } from 'payload';

export const photo = (name = 'photo'): Field => ({
  name,
  type: 'upload',
  relationTo: 'media',
  label: 'Foto',
});

export const link = (label = 'Link', name = 'link'): GroupField => ({
  name,
  type: 'group',
  label,
  admin: {
    description:
      'Indirizzo: una pagina del sito (/contatti), una email (mailto:nome@dominio.it) o un altro sito. Senza testo il link non compare.',
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', label: 'Testo' },
        {
          name: 'href',
          type: 'text',
          label: 'Indirizzo',
          validate: (value: string | null | undefined) =>
            !value ||
            /^(\/(?!\/)|https?:\/\/|mailto:|tel:)/.test(value) ||
            'Deve iniziare con /, https://, mailto: o tel:',
        },
      ],
    },
  ],
});

export const background = (defaultValue: 'white' | 'paper' | 'brand' | 'ink' = 'white'): Field => ({
  name: 'background',
  type: 'select',
  label: 'Sfondo',
  required: true,
  defaultValue,
  options: [
    { label: 'Bianco', value: 'white' },
    { label: 'Grigio chiaro', value: 'paper' },
    { label: 'Blu', value: 'brand' },
    { label: 'Nero', value: 'ink' },
  ],
});

export const title: Field = { name: 'title', type: 'text', label: 'Titolo' };

export const body = (description?: string): Field => ({
  name: 'body',
  type: 'textarea',
  label: 'Testo',
  admin: { description },
});

export const seo: Field = {
  name: 'seo',
  type: 'group',
  label: 'Motori di ricerca',
  interfaceName: 'Seo',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Titolo',
      admin: { description: 'Nella scheda del browser e su Google.' },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Descrizione',
      admin: { description: 'Una o due frasi, circa 150 caratteri.' },
    },
  ],
};
