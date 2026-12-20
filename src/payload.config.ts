import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { it } from '@payloadcms/translations/languages/it';
import { buildConfig } from 'payload';
import sharp from 'sharp';
import { Machines, Media, Users } from './cms/collections';
import { getPayloadSecret } from './cms/env';
import { Company, Contact, Design, Home, MachinesPage, Settings } from './cms/globals';

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  secret: getPayloadSecret(),
  admin: {
    user: Users.slug,
    importMap: { baseDir: dirname },
    meta: { titleSuffix: ' · Bieffegi' },
    livePreview: {
      breakpoints: [
        { name: 'phone', label: 'Telefono', width: 390, height: 844 },
        { name: 'desktop', label: 'Computer', width: 1440, height: 900 },
      ],
    },
  },
  i18n: { supportedLanguages: { it }, fallbackLanguage: 'it' },
  collections: [Machines, Media, Users],
  globals: [Home, MachinesPage, Design, Company, Contact, Settings],
  db: postgresAdapter({
    // Without an answer in 5 seconds the pages fall back to the content they already have.
    pool: { connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 5000 },
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  sharp,
});
