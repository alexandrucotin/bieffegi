import clsx from 'clsx';
import type { StatementBlock } from '@/payload-types';
import { ButtonLink, TextLink } from '../ui/button';
import { LitHeading } from '../ui/lit-heading';
import { SectionBox } from './section-box';
import { TONES } from './tone';

export function Statement({ block, joined }: { block: StatementBlock; joined: boolean }) {
  const { title, body, background, link, secondLink } = block;
  const { link: variant, muted } = TONES[background];
  const hasLink = Boolean(link?.label && link.href);
  const text = body && <p className={clsx('max-w-[28em] text-lead whitespace-pre-line', muted)}>{body}</p>;

  return (
    <SectionBox
      background={background}
      joined={joined}
      className={
        body
          ? 'grid-two items-end gap-section'
          : 'flex flex-wrap items-center justify-between gap-x-16 gap-y-7'
      }
    >
      <div className="flex flex-col gap-[22px]">
        {title && <LitHeading text={title} className="max-w-[12em] text-title" />}
        {hasLink && text}
      </div>
      {hasLink ? (
        <div className="flex flex-col items-start gap-3.5">
          <ButtonLink href={link!.href!} variant={variant}>
            {link!.label}
          </ButtonLink>
          {secondLink?.label && secondLink.href && (
            <TextLink href={secondLink.href} variant={variant}>
              {secondLink.label}
            </TextLink>
          )}
        </div>
      ) : (
        text
      )}
    </SectionBox>
  );
}
