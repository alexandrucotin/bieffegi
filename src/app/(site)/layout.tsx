import type { Metadata, Viewport } from 'next';
import { Archivo, Cardo } from 'next/font/google';
import { draftMode } from 'next/headers';
import type { ReactNode } from 'react';
import { isCmsEnabled, siteUrl } from '@/cms/env';
import { DraftBar } from '@/components/layout/draft-bar';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { getMachines, getSettings } from '@/content';
import '../globals.css';

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo' });
const cardo = Cardo({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--font-cardo' });

// Safety net: pages drawn while the database was down catch up within five minutes.
export const revalidate = 300;

export const viewport: Viewport = { themeColor: '#eef1f2' };

export async function generateMetadata(): Promise<Metadata> {
  const { showMissing } = await getSettings();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: 'Bieffegi', template: '%s · Bieffegi' },
    // A site with "to be completed" markers is not ready for search engines.
    robots: showMissing ? { index: false, follow: false } : undefined,
  };
}

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [settings, machines] = await Promise.all([getSettings(), getMachines()]);
  const isDraft = isCmsEnabled && (await draftMode()).isEnabled;

  return (
    <html lang="it" className={`${archivo.variable} ${cardo.variable}`}>
      <head>
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </head>
      <body>
        <Header cta={settings.cta} phone={settings.phone} />
        <main data-page>{children}</main>
        <Footer settings={settings} machines={machines.filter((machine) => machine.hasPage)} />
        {isDraft && <DraftBar />}
      </body>
    </html>
  );
}
