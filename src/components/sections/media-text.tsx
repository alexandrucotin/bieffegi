import clsx from 'clsx';
import { toPhoto } from '@/lib/photo';
import type { MediaTextBlock } from '@/payload-types';
import { ButtonLink, TextLink } from '../ui/button';
import { FramedPhoto } from '../ui/framed-photo';
import { LitHeading } from '../ui/lit-heading';
import { Reveal } from '../ui/reveal';
import { SectionBox } from './section-box';
import { TONES } from './tone';

export function MediaText({ block, joined }: { block: MediaTextBlock; joined: boolean }) {
  const { title, body, background, largeTitle, photoRight, link } = block;
  const photo = toPhoto(block.photo);
  const tone = TONES[background];
  const paragraphs = body?.split(/\n\s*\n/).filter(Boolean) ?? [];
  const LinkTag = tone.link === 'light' ? ButtonLink : TextLink;

  return (
    <SectionBox background={background} joined={joined}>
      {largeTitle && title && (
        <LitHeading text={title} className="mb-[clamp(40px,6vw,88px)] max-w-[9.5em] text-display" />
      )}
      <div className={clsx('grid-two gap-section', largeTitle ? 'items-end' : 'items-center')}>
        {photo && (
          <FramedPhoto
            photo={photo}
            className={clsx(largeTitle ? 'aspect-3/2' : 'aspect-4/3', photoRight && 'desk:order-last')}
          />
        )}
        <Reveal className="flex flex-col items-start gap-6">
          {!largeTitle && title && <h2 className="text-title">{title}</h2>}
          {paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className={clsx(
                paragraphs.length === 1 ? 'max-w-[28em] text-lead' : 'max-w-[34em]',
                tone.muted,
              )}
            >
              {paragraph}
            </p>
          ))}
          {link?.label && link.href && (
            <LinkTag href={link.href} variant={tone.link}>
              {link.label}
            </LinkTag>
          )}
        </Reveal>
      </div>
    </SectionBox>
  );
}
