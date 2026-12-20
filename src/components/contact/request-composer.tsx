'use client';

import clsx from 'clsx';
import { useState } from 'react';
import type { ContactContent } from '@/content/types';

type Props = Pick<ContactContent, 'needs' | 'materials' | 'pieceExample' | 'note'> & { email: string };

/** Prepares an email from four answers. Nothing is sent from the website. */
export function RequestComposer({ needs, materials, pieceExample, note, email }: Props) {
  const [need, setNeed] = useState(needs?.[0] ?? '');
  const [material, setMaterial] = useState(materials?.[0] ?? '');
  const [piece, setPiece] = useState('');
  const [rate, setRate] = useState('');

  const message = [
    'Buongiorno,',
    need && `cerco una soluzione per ${need.toLowerCase()}.`,
    material && `Materiale: ${material.toLowerCase()}.`,
    piece.trim() && `Pezzo: ${piece.trim()}.`,
    rate.trim() && `Produzione richiesta: ${rate.trim()} al minuto.`,
    'Possiamo fissare un incontro?',
  ]
    .filter(Boolean)
    .join('\n');
  const subject = encodeURIComponent(`Richiesta: ${need.toLowerCase()}`);
  const body = encodeURIComponent(message.replace(/\n/g, '\r\n'));

  return (
    <section className="grid-two items-start gap-section px-page pb-[clamp(72px,8.5vw,132px)]">
      <div className="flex flex-col gap-9">
        <Choice legend="Cosa devi fare?" options={needs} value={need} onChange={setNeed} />
        <Choice legend="Con che materiale?" options={materials} value={material} onChange={setMaterial} />
        <label className="flex flex-col gap-3.5">
          <span className="text-heading">Che pezzo è?</span>
          <input
            type="text"
            value={piece}
            onChange={(event) => setPiece(event.target.value)}
            placeholder={pieceExample ?? undefined}
            className={INPUT}
          />
        </label>
        <label className="flex flex-col gap-3.5">
          <span className="text-heading">Quanti al minuto?</span>
          <input
            type="text"
            inputMode="numeric"
            value={rate}
            onChange={(event) => setRate(event.target.value)}
            placeholder="40"
            className={clsx(INPUT, 'max-w-[220px]')}
          />
        </label>
      </div>
      <div className="flex flex-col items-start gap-6 rounded-card bg-white p-[clamp(24px,3vw,44px)]">
        <h2 className="text-heading">La tua email</h2>
        <p aria-live="polite" className="text-xl leading-normal wrap-anywhere whitespace-pre-line">
          {message}
        </p>
        <a
          href={`mailto:${email}?subject=${subject}&body=${body}`}
          className="inline-block rounded-full bg-brand px-7 py-4 font-semibold text-white transition-colors duration-250 hover:bg-accent hover:text-ink"
        >
          Apri l’email pronta
        </a>
        <p className="text-small text-muted">{note}</p>
      </div>
    </section>
  );
}

const INPUT =
  'min-h-[54px] w-full rounded-[14px] border-[1.5px] border-[#8d989f] bg-white px-4 py-3 placeholder:text-[#66727a]';

type ChoiceProps = {
  legend: string;
  options?: string[] | null;
  value: string;
  onChange: (value: string) => void;
};

function Choice({ legend, options, value, onChange }: ChoiceProps) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3.5 text-heading">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options?.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === value}
            onClick={() => onChange(option)}
            className={clsx(
              'min-h-[52px] rounded-full border-[1.5px] border-brand px-[22px] font-semibold transition-colors duration-250',
              option === value ? 'bg-brand text-white' : 'bg-white text-brand',
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
