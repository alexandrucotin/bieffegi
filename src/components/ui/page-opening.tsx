type Props = { title?: string | null; lead?: string | null };

/** Title and introduction of a page without a 3D scene. */
export function PageOpening({ title, lead }: Props) {
  return (
    <section className="flex flex-col gap-8 px-page pt-[clamp(136px,13vw,200px)] pb-[clamp(40px,5vw,72px)]">
      <h1 className="max-w-[8.5em] text-display">{title}</h1>
      {lead && <p className="max-w-[28em] text-lead">{lead}</p>}
    </section>
  );
}
