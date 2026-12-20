import type { Section } from '@/content/types';
import { toPhoto } from '@/lib/photo';
import { FullPhoto } from './full-photo';
import { BigNumber, Clients, Columns, List, Stats, Steps } from './lists';
import { MediaText } from './media-text';
import { Statement } from './statement';
import { Story } from './story';
import { Comparison, Specs } from './tables';
import type { Background } from './tone';

type Props = { sections: Section[] | null | undefined; showMissing: boolean };

/**
 * Draws the sections chosen in the panel, in their order.
 * A new kind of section needs: a block in src/cms/blocks.ts, a component, a case here.
 */
export function Sections({ sections, showMissing }: Props) {
  return sections?.map((block, i) => {
    const previous = sections[i - 1];
    const joined = previous !== undefined && backgroundOf(previous) === backgroundOf(block);
    return <SectionBlock key={block.id ?? i} block={block} joined={joined} showMissing={showMissing} />;
  });
}

function backgroundOf(block: Section): Background | null {
  switch (block.blockType) {
    case 'mediaText':
    case 'statement':
    case 'list':
      return block.background;
    case 'stats':
      return 'brand';
    case 'bigNumber':
      return 'ink';
    case 'columns':
      return 'paper';
    case 'steps':
    case 'specs':
    case 'comparison':
    case 'clients':
      return 'white';
    default:
      return null;
  }
}

type BlockProps = { block: Section; joined: boolean; showMissing: boolean };

function SectionBlock({ block, joined, showMissing }: BlockProps) {
  switch (block.blockType) {
    case 'stats':
      return <Stats block={block} joined={joined} />;
    case 'mediaText':
      return <MediaText block={block} joined={joined} />;
    case 'steps':
      return <Steps block={block} joined={joined} />;
    case 'specs':
      return <Specs block={block} joined={joined} showMissing={showMissing} />;
    case 'comparison':
      return <Comparison block={block} joined={joined} />;
    case 'statement':
      return <Statement block={block} joined={joined} />;
    case 'list':
      return <List block={block} joined={joined} />;
    case 'bigNumber':
      return <BigNumber block={block} joined={joined} />;
    case 'columns':
      return <Columns block={block} joined={joined} />;
    case 'story':
      return <Story block={block} />;
    case 'clients':
      return <Clients block={block} joined={joined} />;
    case 'fullPhoto': {
      const photo = toPhoto(block.photo);
      return photo && <FullPhoto photo={photo} />;
    }
  }
}
