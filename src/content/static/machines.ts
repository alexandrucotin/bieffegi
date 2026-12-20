import type { MachineContent, Section } from '../types';
import { photo } from './photo';

const closing = (title: string): Section => ({
  blockType: 'statement',
  title,
  background: 'ink',
  link: { label: 'Raccontaci il progetto', href: '/contatti' },
  secondLink: { label: 'Confronta le altre macchine', href: '/macchine' },
});

export const machines: MachineContent[] = [
  {
    name: 'DiBlow',
    slug: 'diblow',
    family: 'blow',
    order: 1,
    hasPage: true,
    lead: 'Soffiatrice rotante a doppio stampo per particolari tecnici, come i tubi plastici degli elettrodomestici.',
    highlights: [
      { strong: 'Doppio stampo', rest: 'su torretta rotante' },
      { strong: 'Dal 2013', rest: 'la macchina di punta della gamma' },
    ],
    model: 'diblow',
    labels: [
      { point: 'head', text: 'Testa di estrusione', height: 70 },
      { point: 'turret', text: 'Torretta rotante', height: 46 },
      { point: 'hmi', text: 'Pannello operatore', height: 60 },
    ],
    sections: [
      {
        blockType: 'mediaText',
        title: 'Una stazione soffia, l’altra scarica.',
        body: 'Due stampi lavorano sulla stessa torretta. Mentre uno è sotto la testa di estrusione, dall’altro si toglie il pezzo finito.\n\nÈ pensata per il soffiaggio tecnico: particolari come i tubi plastici degli elettrodomestici.',
        photo: photo('soffiatrice.jpg', 'Particolare della soffiatrice: struttura gialla e testa in acciaio'),
        background: 'white',
      },
      {
        blockType: 'steps',
        title: 'Un ciclo, tre momenti.',
        items: [
          {
            title: 'Estrude',
            body: 'Dalla testa scende il tubo di plastica calda, tra le due metà dello stampo aperto.',
          },
          {
            title: 'Soffia',
            body: 'Lo stampo si chiude e l’aria porta la plastica contro le pareti, fino alla forma finale.',
          },
          {
            title: 'Ruota',
            body: 'La torretta gira: il pezzo esce e il secondo stampo è già pronto sotto la testa.',
          },
        ],
      },
      {
        blockType: 'mediaText',
        title: 'Nata nel 2013, da un cliente che voleva di più.',
        body: 'Era il progetto più grande mai affrontato da una Bieffegi ancora molto giovane. Oggi è la macchina simbolo della gamma.',
        photo: photo('camion.jpg', 'Una soffiatrice blu e gialla su un camion, pronta per la consegna'),
        photoRight: true,
        background: 'brand',
      },
      {
        blockType: 'specs',
        title: 'Scheda tecnica',
        rows: [
          { name: 'Tipo', value: 'Soffiatrice rotante a doppio stampo singolo' },
          { name: 'Impiego', value: 'Soffiaggio di particolari tecnici' },
          { name: 'Produzione oraria' },
          { name: 'Dimensioni massime del pezzo' },
          { name: 'Materiali lavorabili' },
          { name: 'Forza di chiusura' },
          { name: 'Potenza installata' },
          { name: 'Ingombro' },
        ],
      },
      closing('Che pezzo devi soffiare?'),
    ],
    seo: {
      title: 'DiBlow, soffiatrice rotante a doppio stampo',
      description:
        'DiBlow è la soffiatrice rotante a doppio stampo di Bieffegi per particolari tecnici, come i tubi plastici degli elettrodomestici.',
    },
  },
  {
    name: 'MonoBlow',
    slug: 'monoblow',
    family: 'blow',
    order: 2,
    summary: 'Soffiatrice tecnica',
  },
  {
    name: 'SeriLin',
    slug: 'serilin',
    family: 'print',
    order: 1,
    hasPage: true,
    summary: 'Serigrafica lineare full electric a 2 o 3 colori, su plastica, metallo e vetro.',
    lead: 'Serigrafica lineare full electric per flaconi in plastica, metallo e vetro. Si attrezza in fretta e cambia formato senza complicazioni.',
    highlights: [
      { strong: 'Fino a 54', rest: 'pezzi al minuto' },
      { strong: 'Da 22 a 123 mm', rest: 'di diametro' },
    ],
    model: 'serilin',
    labels: [
      { point: 'uv', text: 'UV LED Phoseon', height: 78 },
      { point: 'screen', text: 'Telaio di stampa, fino a 370 mm', height: 100 },
      { point: 'hmi', text: 'Pannello UMI', height: 20 },
    ],
    variants: [
      { label: '2 colori', colors: 2, footprint: '4700 × 1200 × 2000 mm' },
      { label: '3 colori', colors: 3, footprint: '6300 × 1200 × 2000 mm' },
    ],
    sections: [
      {
        blockType: 'stats',
        items: [
          { value: '54/min', label: 'flaconi cilindrici a tre colori' },
          { value: '22–123', label: 'mm di diametro o diagonale' },
          { value: '370', label: 'mm di lunghezza massima di stampa' },
          { value: '10.000', label: 'ricette di produzione in memoria' },
        ],
      },
      {
        blockType: 'mediaText',
        title: 'UMI, l’interfaccia che accompagna chi sta in linea.',
        body: 'L’abbiamo scritta noi, schermata per schermata. L’operatore viene guidato nell’avvio, nel cambio formato e nella diagnostica, così la formazione richiede meno tempo.\n\nLe ricette si creano a bordo macchina o da remoto con UMI WebView, e si condividono con le altre macchine compatibili.',
        photo: photo('umi.jpg', 'Pannello operatore con l’interfaccia UMI'),
        background: 'white',
      },
      {
        blockType: 'specs',
        title: 'Scheda tecnica',
        rows: [
          { name: 'Materiali', value: 'Plastica, metallo, vetro' },
          { name: 'Formati', value: 'Cilindrici, conici, quadrangolari, ellittici' },
          { name: 'Altezza, collo compreso', value: 'Da 34 a 300 mm' },
          { name: 'Produzione media', value: 'Da 40 a 48 pezzi al minuto' },
          { name: 'Esportazione ricette', value: 'CSV, XML, JSON' },
          { name: 'Protocolli 4.0', value: 'Modbus TCP e OPC UA' },
          { name: 'Assistenza', value: 'Teleassistenza e visualizzazione da remoto' },
        ],
      },
      {
        blockType: 'mediaText',
        title: 'RoboLoader la carica da solo.',
        body: 'Il caricatore robotizzato si integra con SeriLin e con UMI. Lavora con diametri da 30 a 120 mm e si attrezza in meno di 5 minuti.',
        photo: photo('loader.jpg', 'RoboLoader mentre preleva un flacone bianco'),
        photoRight: true,
        background: 'paper',
        link: { label: 'Guarda tutta la gamma', href: '/macchine' },
      },
      closing('Mandaci il tuo flacone, vediamo come stamparlo.'),
    ],
    seo: {
      title: 'SeriLin, serigrafica lineare full electric',
      description:
        'SeriLin stampa fino a 54 flaconi al minuto a tre colori su plastica, metallo e vetro, con asciugatura UV LED e interfaccia UMI.',
    },
  },
  {
    name: 'RoboLoader',
    slug: 'roboloader',
    family: 'print',
    order: 2,
    summary: 'Caricatore robotizzato per macchine serigrafiche',
    keyData: 'Diametri da 30 a 120 mm, attrezzaggio in meno di 5 minuti',
  },
  { name: 'UVDryer', slug: 'uvdryer', family: 'print', order: 3, summary: 'Asciugatore UV' },
  {
    name: 'UVDryer Mini',
    slug: 'uvdryer-mini',
    family: 'print',
    order: 4,
    summary: 'Asciugatore UV, versione Mini',
  },
  {
    name: 'ObliPack',
    slug: 'oblipack',
    family: 'pack',
    order: 1,
    hasPage: true,
    summary: 'Confezionatrice obliqua per linee manuali, con nastro di ritorno per i sacchetti pronti.',
    lead: 'Confezionatrice obliqua per le linee manuali: imballa oggetti di peso e dimensioni contenuti, come minuteria e componenti per mobili.',
    highlights: [
      { strong: 'Fino a 40', rest: 'confezioni al minuto' },
      { strong: 'Altezza e inclinazione', rest: 'regolabili' },
    ],
    model: 'oblipack',
    footprint: '1500 × 1560 × 1100 mm',
    labels: [
      { point: 'hopper', text: 'Tramoggia', height: 22 },
      { point: 'roll', text: 'Bobina di politene', height: 84 },
      { point: 'belt', text: 'Nastro di ritorno', height: 70 },
    ],
    sections: [
      {
        blockType: 'stats',
        items: [
          { value: '40/min', label: 'confezioni, velocità massima' },
          { value: '2 kW', label: 'di potenza' },
          { value: '8 bar', label: 'di aria compressa' },
        ],
      },
      {
        blockType: 'comparison',
        title: 'Tre versioni, la stessa velocità.',
        body: 'Cambia lo spazio che hai e come lavora chi sta in linea.',
        columns: ['ObliPack', 'Mini', 'Bench'],
        rows: [
          {
            name: 'Quando sceglierla',
            values: [
              'Linee di confezionamento manuale',
              'Linee che esistono già, con poco spazio',
              'Quando i pezzi vanno controllati e contati',
            ],
          },
          {
            name: 'In più',
            values: ['Nastro di ritorno dei sacchetti', 'Ingombro ridotto', 'Ampio banco con separatori'],
          },
          {
            name: 'Velocità massima',
            values: ['40 confezioni al minuto', '40 confezioni al minuto', '40 confezioni al minuto'],
          },
          {
            name: 'Materiale',
            values: ['Politene monopiegato', 'Politene monopiegato', 'Politene monopiegato'],
          },
          { name: 'Lunghezza', values: ['1500 mm', '1150 mm', '1300 mm'] },
          { name: 'Larghezza', values: ['1560 mm', '865 mm', '1550 mm'] },
          { name: 'Altezza', values: ['1100 mm', 'Da 1100 a 1500 mm', '1200 mm'] },
          { name: 'Altezza e inclinazione', values: ['Regolabili', 'Regolabili', 'Regolabili'] },
        ],
      },
      {
        blockType: 'statement',
        title: 'Perché obliqua? Il pezzo scivola da solo nella busta.',
        body: 'L’inclinazione accompagna il pezzo nel sacchetto. L’operatore regola altezza e angolo in base a quello che sta confezionando.',
        background: 'brand',
      },
      closing('Che cosa devi confezionare?'),
    ],
    seo: {
      title: 'ObliPack, confezionatrice obliqua',
      description:
        'ObliPack, ObliPack Mini e ObliPack Bench: confezionatrici oblique fino a 40 confezioni al minuto per minuteria e componenti per mobili.',
    },
  },
  {
    name: 'ObliPack Mini',
    slug: 'oblipack-mini',
    family: 'pack',
    order: 2,
    summary: 'Compatta, entra nelle linee che hai già',
    keyData: '1150 × 865 mm, altezza da 1100 a 1500 mm',
    compareWith: 'oblipack',
  },
  {
    name: 'ObliPack Bench',
    slug: 'oblipack-bench',
    family: 'pack',
    order: 3,
    summary: 'Con banco e separatori per controllare e contare i pezzi',
    keyData: '1300 × 1550 × 1200 mm',
    compareWith: 'oblipack',
  },
];
