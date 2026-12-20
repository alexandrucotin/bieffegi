import { ButtonLink } from '@/components/ui/button';
import { PageOpening } from '@/components/ui/page-opening';

export default function NotFound() {
  return (
    <>
      <PageOpening
        title="Questa pagina non c’è."
        lead="Forse l’indirizzo è cambiato. Riparti dalle macchine."
      />
      <div className="px-page pb-[clamp(72px,8.5vw,132px)]">
        <ButtonLink href="/macchine">Vedi le macchine</ButtonLink>
      </div>
    </>
  );
}
