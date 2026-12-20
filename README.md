# Sito Bieffegi

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion per le animazioni, Payload 3 per i contenuti.
I modelli 3D sono scritti in WebGL2, senza librerie.

## Avviare il sito

Serve Node 24 (la versione esatta è in `.nvmrc`) e pnpm.

```bash
nvm use
pnpm install
pnpm dev
```

Il sito è su http://localhost:3000. **Non serve altro**: senza database usa i contenuti statici.

## I contenuti

| Payload | Da dove arrivano i testi | Pannello `/admin` |
| --- | --- | --- |
| non configurato (manca `DATABASE_URL`) | `src/content/static` | spento, risponde 404 |
| configurato | database; per ciò che non è mai stato pubblicato, i contenuti statici | attivo |
| configurato ma il database non risponde | ultimi contenuti letti, altrimenti quelli statici | non disponibile |

Finché Payload non c'è, i testi si modificano in `src/content/static`:

- `pages.ts`: home, macchine, progettazione, azienda, contatti
- `machines.ts`: le nove macchine e le loro schede
- `settings.ts`: indirizzo, telefono, email, orari

Le foto vanno in `public/images` e si richiamano con `photo('nome.jpg', 'descrizione')`.

Le pagine sono fatte di **sezioni** (testo e foto, numeri, scheda tecnica, elenco…) che si possono
aggiungere, togliere e riordinare, sia nei file statici sia nel pannello.

### Dati da completare

Con `showMissing: true` (nel pannello: «Mostra i dati da completare») i valori mancanti sono evidenziati e
**il sito chiede a Google di non indicizzarlo**. Va disattivato quando i dati sono completi: le righe vuote
spariscono e il sito diventa indicizzabile.

## Attivare Payload

In locale serve Docker:

1. copiare `.env.example` in `.env` e compilare `PAYLOAD_SECRET`
2. `pnpm db` avvia Postgres sulla porta 5439
3. `pnpm seed` crea le tabelle e carica i contenuti statici (si rifiuta se il database ha già contenuti)
4. `pnpm dev`, poi http://localhost:3000/admin per creare il primo utente, che diventa amministratore

Online:

1. creare un Postgres e impostare `DATABASE_URL`, `PAYLOAD_SECRET` e `NEXT_PUBLIC_SITE_URL`
2. usare `pnpm build:cms` come comando di build: applica le migrazioni e poi costruisce il sito
3. eseguire `pnpm seed` una volta sola, verso quel database
4. creare subito il primo utente su `/admin`: finché non esiste, chiunque apra la pagina può farlo

Da decidere prima di andare online con Payload:

- **Foto caricate dal pannello.** Finiscono nella cartella `media/`. Su Vercel e simili la cartella non è
  permanente: serve un adattatore, per esempio `@payloadcms/storage-vercel-blob` o `@payloadcms/storage-s3`.
- **Email.** Senza un adattatore il recupero della password non spedisce nulla.

## Modificare il sito

| Cosa | Dove |
| --- | --- |
| Colori, caratteri, dimensioni | `@theme` in `src/app/globals.css` |
| Voci del menu | `src/components/layout/navigation.ts` |
| Aspetto di una sezione | `src/components/sections` |
| Scene della home | `src/components/home` |
| Modelli 3D | `src/lib/machine3d/machines` |
| Inquadratura dei modelli | `src/components/machines/framing.ts` |
| Campi del pannello | `src/cms` |

Nuovo tipo di sezione: blocco in `src/cms/blocks.ts`, componente in `src/components/sections`, caso in
`src/components/sections/index.tsx`.

Dopo una modifica a `src/cms`:

```bash
pnpm generate
pnpm payload migrate:create nome-della-modifica
```

## Controlli

```bash
pnpm typecheck
pnpm lint
pnpm build
```

La cartella `canvas/` contiene la proposta grafica originale e non fa parte del sito.
