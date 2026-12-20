'use client';

import { PageOpening } from '@/components/ui/page-opening';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <>
      <PageOpening title="Qualcosa non ha funzionato." lead="Riprova tra qualche istante." />
      <div className="px-page pb-[clamp(72px,8.5vw,132px)]">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-brand px-7 py-4 font-semibold text-white"
        >
          Riprova
        </button>
      </div>
    </>
  );
}
