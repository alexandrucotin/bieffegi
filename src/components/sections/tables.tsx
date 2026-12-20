import type { ComparisonBlock, SpecsBlock } from '@/payload-types';
import { Missing } from '../ui/missing';
import { SectionBox } from './section-box';

const CELL = 'border-t border-[#b9c1c6] py-[15px] pr-5 text-left align-top';

type SpecsProps = { block: SpecsBlock; joined: boolean; showMissing: boolean };

export function Specs({ block, joined, showMissing }: SpecsProps) {
  const rows = block.rows?.filter((row) => row.value || showMissing) ?? [];
  if (rows.length === 0) return null;
  return (
    <SectionBox background="white" joined={joined}>
      <h2 className="mb-7 text-title">{block.title}</h2>
      <table className="w-full">
        <tbody>
          {rows.map(({ name, value }, i) => (
            <tr key={i}>
              <th scope="row" className={`${CELL} w-[34%] font-medium text-muted`}>
                {name}
              </th>
              <td className={CELL}>{value || <Missing />}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </SectionBox>
  );
}

export function Comparison({ block, joined }: { block: ComparisonBlock; joined: boolean }) {
  const columns = block.columns ?? [];
  return (
    <SectionBox background="white" joined={joined}>
      <h2 className="text-title">{block.title}</h2>
      {block.body && <p className="mt-3.5 max-w-[28em] text-lead text-muted">{block.body}</p>}
      <div
        role="region"
        aria-label={block.title ?? 'Confronto'}
        tabIndex={0}
        className="relative mt-9 overflow-x-auto"
      >
        <table className="w-full min-w-[760px]">
          <thead>
            <tr>
              <td />
              {columns.map((column) => (
                <th key={column} scope="col" className="py-[15px] pr-5 text-left text-[22px] font-semibold">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows?.map(({ name, values }, i) => (
              <tr key={i}>
                <th scope="row" className={`${CELL} font-medium text-muted`}>
                  {name}
                </th>
                {columns.map((column, j) => (
                  <td key={column} className={CELL}>
                    {values?.[j]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionBox>
  );
}
