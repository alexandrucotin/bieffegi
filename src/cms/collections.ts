import type { CollectionConfig } from 'payload';
import { adminOrSelf, isAdmin, isLoggedIn, publishedOrLoggedIn } from './access';
import { sections } from './blocks';
import { seo } from './fields';
import { refreshAfterChange, refreshAfterDelete } from './hooks';
import { previewOptions } from './preview';

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Utente', plural: 'Utenti' },
  auth: { maxLoginAttempts: 8, lockTime: 10 * 60 * 1000 },
  admin: { useAsTitle: 'email', defaultColumns: ['email', 'role'], group: 'Impostazioni' },
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: adminOrSelf,
    update: adminOrSelf,
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        // The first account manages the others.
        if (
          operation === 'create' &&
          (await req.payload.count({ collection: 'users', req })).totalDocs === 0
        ) {
          return { ...data, role: 'admin' };
        }
        return data;
      },
    ],
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      label: 'Ruolo',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      access: {
        create: ({ req }) => req.user?.role === 'admin',
        update: ({ req }) => req.user?.role === 'admin',
      },
      options: [
        { label: 'Amministratore', value: 'admin' },
        { label: 'Redattore', value: 'editor' },
      ],
    },
  ],
};

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Foto', plural: 'Foto' },
  admin: { useAsTitle: 'alt', group: 'Contenuti' },
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: { afterChange: [refreshAfterChange], afterDelete: [refreshAfterDelete] },
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    focalPoint: false,
    resizeOptions: { width: 2400, withoutEnlargement: true },
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Descrizione',
      required: true,
      admin: { description: 'Cosa si vede nella foto: serve a chi non la vede e a Google.' },
    },
  ],
};

export const Machines: CollectionConfig = {
  slug: 'machines',
  labels: { singular: 'Macchina', plural: 'Macchine' },
  defaultSort: ['family', 'order'],
  admin: {
    useAsTitle: 'name',
    group: 'Contenuti',
    defaultColumns: ['name', 'family', 'order', '_status'],
    ...previewOptions((doc) => (doc.hasPage ? `/macchine/${doc.slug}` : '/macchine')),
  },
  access: { read: publishedOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  versions: { drafts: { autosave: { interval: 800 } }, maxPerDoc: 30 },
  hooks: { afterChange: [refreshAfterChange], afterDelete: [refreshAfterDelete] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Macchina',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'name', type: 'text', label: 'Nome', required: true },
                {
                  name: 'slug',
                  type: 'text',
                  label: 'Indirizzo della pagina',
                  required: true,
                  unique: true,
                  index: true,
                  admin: { description: 'Solo lettere minuscole, numeri e trattini.' },
                  validate: (value: string | null | undefined) =>
                    /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value ?? '') ||
                    'Usa solo lettere minuscole, numeri e trattini.',
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'family',
                  type: 'select',
                  label: 'Famiglia',
                  required: true,
                  options: [
                    { label: 'Soffiare', value: 'blow' },
                    { label: 'Stampare', value: 'print' },
                    { label: 'Confezionare', value: 'pack' },
                  ],
                },
                { name: 'order', type: 'number', label: 'Posizione', required: true, defaultValue: 1 },
              ],
            },
            {
              name: 'hasPage',
              type: 'checkbox',
              label: 'Ha una scheda propria',
              admin: { description: 'Senza scheda compare solo nell’elenco.' },
            },
            {
              name: 'summary',
              type: 'text',
              label: 'Descrizione breve',
              admin: { description: 'Nella pagina con tutte le macchine.' },
            },
            {
              name: 'keyData',
              type: 'text',
              label: 'Dati nell’elenco',
              admin: { condition: (data) => !data.hasPage, description: 'Vuoto: dato da completare.' },
            },
            {
              name: 'compareWith',
              type: 'relationship',
              relationTo: 'machines',
              label: 'Confrontata nella scheda di',
              admin: { condition: (data) => !data.hasPage },
            },
            {
              name: 'lead',
              type: 'textarea',
              label: 'Descrizione in testa alla scheda',
              admin: { condition: (data) => data.hasPage },
            },
            {
              name: 'highlights',
              type: 'array',
              label: 'Punti chiave',
              labels: { singular: 'Punto', plural: 'Punti' },
              admin: { condition: (data) => data.hasPage },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'strong', type: 'text', label: 'In grassetto', required: true },
                    { name: 'rest', type: 'text', label: 'Resto della frase' },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Modello 3D',
          fields: [
            {
              name: 'model',
              type: 'select',
              label: 'Modello 3D',
              admin: { description: 'I modelli si aggiungono nel codice: src/lib/machine3d/machines.' },
              options: [
                { label: 'DiBlow', value: 'diblow' },
                { label: 'SeriLin', value: 'serilin' },
                { label: 'ObliPack', value: 'oblipack' },
              ],
            },
            {
              name: 'footprint',
              type: 'text',
              label: 'Ingombro',
              admin: { description: 'Se ci sono versioni si usa il loro.' },
            },
            {
              name: 'labels',
              type: 'array',
              label: 'Etichette sul modello',
              labels: { singular: 'Etichetta', plural: 'Etichette' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'point',
                      type: 'select',
                      label: 'Punto',
                      required: true,
                      options: [
                        { label: 'DiBlow: testa', value: 'head' },
                        { label: 'DiBlow: torretta', value: 'turret' },
                        { label: 'SeriLin: lampada UV', value: 'uv' },
                        { label: 'SeriLin: telaio', value: 'screen' },
                        { label: 'DiBlow e SeriLin: pannello', value: 'hmi' },
                        { label: 'ObliPack: tramoggia', value: 'hopper' },
                        { label: 'ObliPack: bobina', value: 'roll' },
                        { label: 'ObliPack: nastro', value: 'belt' },
                      ],
                    },
                    { name: 'text', type: 'text', label: 'Testo', required: true },
                    {
                      name: 'height',
                      type: 'number',
                      label: 'Altezza (px)',
                      required: true,
                      defaultValue: 60,
                    },
                  ],
                },
              ],
            },
            {
              name: 'variants',
              type: 'array',
              label: 'Versioni',
              labels: { singular: 'Versione', plural: 'Versioni' },
              admin: { condition: (data) => data.model === 'serilin' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', label: 'Nome', required: true },
                    { name: 'colors', type: 'number', label: 'Colori', required: true, min: 2, max: 3 },
                    { name: 'footprint', type: 'text', label: 'Ingombro' },
                  ],
                },
              ],
            },
          ],
        },
        { label: 'Contenuto della scheda', fields: [sections] },
        { label: 'Google', fields: [seo] },
      ],
    },
  ],
};
