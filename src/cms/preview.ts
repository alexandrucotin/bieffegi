/** Preview button and live preview: both open the page in draft mode. */
export function previewOptions(path: string | ((doc: Record<string, unknown>) => string)) {
  const url = (doc: Record<string, unknown>) =>
    `/preview?path=${encodeURIComponent(typeof path === 'string' ? path : path(doc))}`;
  return {
    preview: (doc: Record<string, unknown>) => url(doc),
    livePreview: { url: ({ data }: { data: Record<string, unknown> }) => url(data) },
  };
}
