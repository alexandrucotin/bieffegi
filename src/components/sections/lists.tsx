import clsx from 'clsx';
import { toPhoto } from '@/lib/photo';
import type {
  BigNumberBlock,
  ClientsBlock,
  ColumnsBlock,
  ListBlock,
  StatsBlock,
  StepsBlock,
} from '@/payload-types';
import { CountUp } from '../ui/count-up';
import { FramedPhoto } from '../ui/framed-photo';
import { Reveal } from '../ui/reveal';
import { SectionBox } from './section-box';
import { TONES } from './tone';

type Props<Block> = { block: Block; joined: boolean };

export function Stats({ block, joined }: Props<StatsBlock>) {
  return (
    <SectionBox
      background="brand"
      joined={joined}
      className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-10 gap-y-8"
    >
      {block.items?.map(({ value, label }, i) => (
        <Reveal key={i} as="p" className="flex flex-col gap-1.5">
          <strong className="text-[clamp(48px,5.2vw,78px)] leading-none font-semibold tracking-[-0.03em]">
            {value}
          </strong>
          <span className="text-[#d5e0ee]">{label}</span>
        </Reveal>
      ))}
    </SectionBox>
  );
}

export function Steps({ block, joined }: Props<StepsBlock>) {
  return (
    <SectionBox background="white" joined={joined}>
      {block.title && <h2 className="mb-[clamp(28px,3.4vw,48px)] text-title">{block.title}</h2>}
      <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-8 gap-y-9">
        {block.items?.map(({ title, body }, i) => (
          <Reveal key={i} as="li" className="flex flex-col gap-2.5 border-t-3 border-brand pt-5">
            <h3 className="text-heading">{title}</h3>
            <p className="max-w-[26em] text-muted">{body}</p>
          </Reveal>
        ))}
      </ol>
    </SectionBox>
  );
}

export function List({ block, joined }: Props<ListBlock>) {
  const { muted } = TONES[block.background];
  const grid = block.layout === 'grid';
  return (
    <SectionBox background={block.background} joined={joined}>
      {block.title && <h2 className="mb-[clamp(32px,4.4vw,64px)] max-w-[13em] text-title">{block.title}</h2>}
      <div className={clsx(grid && 'grid-two gap-x-[clamp(36px,5vw,72px)]')}>
        {block.items?.map(({ title, body }, i) => (
          <Reveal
            key={i}
            className={clsx(
              'border-t border-line',
              grid
                ? 'flex flex-col gap-2.5 pt-[26px] pb-10'
                : 'grid gap-1.5 py-6 desk:grid-cols-[1fr_1.4fr] desk:gap-8',
            )}
          >
            <h3 className="text-heading">{title}</h3>
            <p className={clsx('max-w-[34em]', muted)}>{body}</p>
          </Reveal>
        ))}
      </div>
    </SectionBox>
  );
}

export function BigNumber({ block, joined }: Props<BigNumberBlock>) {
  return (
    <SectionBox background="ink" joined={joined} className="grid-two items-end gap-section">
      <p className="text-[clamp(130px,22vw,340px)] leading-[0.8] font-semibold tracking-[-0.06em] whitespace-nowrap tabular-nums">
        <CountUp value={block.value} />
        {block.unit && <span className="text-[0.34em] tracking-[-0.02em]"> {block.unit}</span>}
      </p>
      <Reveal className="flex flex-col gap-5">
        <h2 className="text-title">{block.title}</h2>
        <p className="max-w-[28em] text-lead text-mist">{block.body}</p>
      </Reveal>
    </SectionBox>
  );
}

export function Columns({ block, joined }: Props<ColumnsBlock>) {
  return (
    <SectionBox
      background="paper"
      joined={joined}
      className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-10 gap-y-12"
    >
      {block.items?.map(({ title, body, photo: field }, i) => {
        const photo = toPhoto(field);
        return (
          <Reveal key={i} className="flex flex-col gap-[18px]">
            <h2 className="font-motto text-[clamp(60px,7vw,104px)] leading-none tracking-[-0.02em] italic">
              {title}
            </h2>
            <p className="max-w-[26em]">{body}</p>
            {photo && (
              <FramedPhoto photo={photo} className="aspect-4/3" sizes="(min-width: 821px) 33vw, 100vw" />
            )}
          </Reveal>
        );
      })}
    </SectionBox>
  );
}

export function Clients({ block, joined }: Props<ClientsBlock>) {
  return (
    <SectionBox background="white" joined={joined}>
      <Reveal>
        <h2 className="mb-5 text-muted">{block.title}</h2>
        <ul className="flex flex-wrap gap-x-12 gap-y-1.5 text-[clamp(28px,3.5vw,52px)] leading-[1.2] font-semibold tracking-[-0.03em]">
          {block.names?.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </Reveal>
    </SectionBox>
  );
}
