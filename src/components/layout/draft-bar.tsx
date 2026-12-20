'use client';

import { RefreshRouteOnSave } from '@payloadcms/live-preview-react';
import { useRouter } from 'next/navigation';

/** Shown only to editors in preview: refreshes the page when the draft is saved. */
export function DraftBar() {
  const router = useRouter();
  return (
    <>
      <RefreshRouteOnSave
        refresh={() => router.refresh()}
        serverURL={typeof window === 'undefined' ? '' : window.location.origin}
      />
      <p className="fixed bottom-4 left-4 z-30 rounded-full bg-todo-bg px-5 py-2.5 text-small font-semibold text-todo">
        Anteprima della bozza.{' '}
        {/* A full page load, so the draft cookie is gone before the page is drawn again. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/preview/exit" className="underline">
          Esci
        </a>
      </p>
    </>
  );
}
