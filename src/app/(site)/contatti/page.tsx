import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { RequestComposer } from '@/components/contact/request-composer';
import { phoneHref } from '@/components/layout/navigation';
import { SectionBox } from '@/components/sections/section-box';
import { PageOpening } from '@/components/ui/page-opening';
import { getContact, getSettings } from '@/content';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata((await getContact()).seo, '/contatti');
}

export default async function ContactPage() {
  const [page, settings] = await Promise.all([getContact(), getSettings()]);
  const { needs, materials, pieceExample, note } = page;
  const { address, phone, hours, emails } = settings;
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <>
      <PageOpening title={page.title} lead={page.lead} />
      <RequestComposer {...{ needs, materials, pieceExample, note }} email={emails[0].address} />
      <SectionBox background="ink" className="grid-two gap-section">
        <div className="flex flex-col items-start gap-[18px]">
          <h2 className="text-title">{page.callTitle}</h2>
          <a
            href={phoneHref(phone)}
            className="py-1.5 text-[clamp(30px,3.6vw,54px)] font-semibold tracking-[-0.02em] text-sky hover:text-white"
          >
            {phone}
          </a>
          <p className="whitespace-pre-line text-mist">{hours}</p>
        </div>
        <div className="flex flex-col gap-[26px]">
          {emails.map(({ label, address: email }) => (
            <p key={email}>
              <strong className="block">{label}</strong>
              <InfoLink href={`mailto:${email}`}>{email}</InfoLink>
            </p>
          ))}
          <p>
            <strong className="block">Sede operativa</strong>
            {address}
            <br />
            <InfoLink href={map}>Apri la mappa</InfoLink>
          </p>
        </div>
      </SectionBox>
    </>
  );
}

function InfoLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="inline-block py-1.5 text-sky underline underline-offset-4 hover:text-white">
      {children}
    </a>
  );
}
