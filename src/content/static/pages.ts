import type {
  CompanyContent,
  ContactContent,
  DesignContent,
  HomeContent,
  MachinesPageContent,
} from '../types';
import { photo } from './photo';

export const home: HomeContent = {
  motto: [
    { word: 'Think.', body: 'Partiamo dal pezzo che devi produrre, non da un catalogo.' },
    { word: 'Draw.', body: 'Meccanica e software nascono nello stesso ufficio tecnico, il nostro.' },
    {
      word: 'Build.',
      body: 'Macchine automatiche per soffiaggio, serigrafia e confezionamento. Oltre cento installate, in Italia e all’estero.',
    },
  ],
  hint: 'Scorri per costruirla',
  familiesTitle: 'Tre famiglie di macchine. Scegli cosa devi fare.',
  number: {
    value: 54,
    body: 'flaconi al minuto, a tre colori. Asciugatura UV LED e motori brushless, per consumare poco anche a pieno ritmo.',
    photo: photo('stampa.jpg', 'SeriLin mentre stampa un flacone: telaio, racla e inchiostri'),
    link: { label: 'Apri la scheda SeriLin', href: '/macchine/serilin' },
  },
  sections: [
    {
      blockType: 'mediaText',
      title: 'Progettiamo anche le macchine degli altri.',
      largeTitle: true,
      body: 'Lo stesso ufficio tecnico che disegna le nostre macchine lavora sul tuo progetto: meccanica, verifiche e software.',
      photo: photo('ufficio.jpg', 'Un progettista Bieffegi al lavoro sul modello CAD di una macchina'),
      background: 'brand',
      link: { label: 'Scopri la progettazione per terzi', href: '/progettazione' },
    },
    {
      blockType: 'mediaText',
      title: 'Tre soci, i loro figli, oltre cento installazioni.',
      body: 'Dalla prima MonoBlow del 2011 al software scritto in casa. Ogni macchina è nata dalla richiesta di un cliente.',
      photo: photo('officina2013.jpg', 'La DiBlow blu e gialla in officina'),
      photoRight: true,
      background: 'white',
      link: { label: 'Leggi la nostra storia', href: '/azienda' },
    },
    {
      blockType: 'clients',
      title: 'Si fidano di noi',
      names: ['CES', 'ATE', 'Nemaz', 'Flaconplast', 'Bergamaschi', 'Joysonquin'],
    },
  ],
  closing: {
    title: 'Che pezzo devi produrre?',
    body: 'Mandaci un disegno, una foto o due righe. Ti rispondiamo per fissare un incontro.',
  },
  seo: {
    title: 'Bieffegi, macchine automatiche per soffiaggio, serigrafia e confezionamento',
    description:
      'Progettiamo e costruiamo macchine automatiche a Lugagnano di Sona, Verona: soffiatrici, serigrafiche e confezionatrici. Oltre cento installazioni.',
  },
};

export const machinesPage: MachinesPageContent = {
  title: 'Nove macchine, tre famiglie.',
  lead: 'Parti da quello che devi fare. Se la macchina che ti serve non c’è, la progettiamo insieme.',
  allLabel: 'Tutte',
  blow: {
    name: 'Soffiare',
    homeText:
      'rotante a doppio stampo per particolari tecnici come i tubi degli elettrodomestici. In gamma anche MonoBlow.',
  },
  print: {
    name: 'Stampare',
    homeText:
      'serigrafica lineare a 2 o 3 colori su plastica, metallo e vetro. In gamma anche RoboLoader e UVDryer.',
  },
  pack: {
    name: 'Confezionare',
    homeText:
      'confezionatrice obliqua per minuteria meccanica e componenti per mobili. In gamma anche Mini e Bench.',
  },
  sections: [
    {
      blockType: 'statement',
      title: 'Non trovi la tua? Le nostre sono nate così.',
      background: 'brand',
      link: { label: 'Raccontaci il progetto', href: '/contatti' },
    },
  ],
  seo: {
    title: 'Macchine per soffiare, stampare e confezionare',
    description:
      'DiBlow, MonoBlow, SeriLin, RoboLoader, UVDryer e ObliPack: la gamma Bieffegi per soffiaggio, serigrafia e confezionamento.',
  },
};

export const design: DesignContent = {
  title: 'Progettiamo anche le macchine degli altri.',
  lead: 'Meccanica, verifiche e software dallo stesso ufficio tecnico che disegna le nostre.',
  sections: [
    {
      blockType: 'list',
      title: 'Puoi affidarci tutto il progetto, o solo la parte che ti manca.',
      layout: 'grid',
      background: 'white',
      items: [
        {
          title: 'Sviluppo meccanico',
          body: 'Cinematiche, prove di stress dei materiali e test di resistenza.',
        },
        {
          title: 'Sviluppo software',
          body: 'Lo scriviamo in azienda, come UMI, l’interfaccia delle nostre macchine.',
        },
        { title: 'Prototipazione', body: 'Dal modello 3D alla prima macchina da provare.' },
        { title: 'Manutenzione', body: 'Restiamo accanto a chi usa la macchina anche dopo la consegna.' },
      ],
    },
    {
      blockType: 'bigNumber',
      value: 350,
      unit: 't',
      title: 'Il lavoro con CES',
      body: 'Per CES sviluppiamo reach stacker e gru gommate di dimensioni eccezionali, capaci di sollevare e trasportare fino a 350 tonnellate. Seguiamo il progetto ancora oggi.',
    },
    {
      blockType: 'columns',
      items: [
        {
          title: 'Think.',
          body: 'Partiamo dal pezzo, dal problema e dallo spazio che hai. Una foto o uno schizzo bastano per cominciare.',
          photo: photo('mono.jpg', 'Una soffiatrice in officina durante il montaggio'),
        },
        {
          title: 'Draw.',
          body: 'Disegniamo meccanica e movimenti e li verifichiamo, prima di tagliare il primo pezzo.',
          photo: photo('ufficio.jpg', 'Un progettista Bieffegi al lavoro sul modello CAD di una macchina'),
        },
        {
          title: 'Build.',
          body: 'Costruiamo, colleghiamo il software e proviamo la macchina finché lavora come deve.',
          photo: photo('robot.jpg', 'Un robot arancione preleva pezzi da un magazzino automatico'),
        },
      ],
    },
    {
      blockType: 'statement',
      title: 'Hai già un disegno? Partiamo da lì.',
      background: 'brand',
      link: { label: 'Raccontaci il progetto', href: '/contatti' },
    },
  ],
  seo: {
    title: 'Progettazione per terzi',
    description:
      'Sviluppo meccanico e software, prototipazione e manutenzione per conto di altre aziende. Fino ai reach stacker da 350 tonnellate con CES.',
  },
};

export const company: CompanyContent = {
  title: 'Tre soci, i loro figli, oltre cento installazioni.',
  lead: 'Da quindici anni costruiamo macchine automatiche a Lugagnano di Sona, vicino a Verona, per clienti in Italia e in Europa.',
  sections: [
    { blockType: 'fullPhoto', photo: photo('officina2013.jpg', 'La DiBlow blu e gialla in officina') },
    {
      blockType: 'story',
      title: 'Le macchine nascono da una richiesta.',
      items: [
        {
          title: '2011, MonoBlow',
          body: 'Le prime soffiatrici colpiscono per precisione e costruzione. I clienti chiedono subito prestazioni più alte.',
          photo: photo('mono.jpg', 'Una soffiatrice in officina durante il montaggio'),
        },
        {
          title: '2013, DiBlow',
          body: 'Un cliente chiede di più. I tre soci si mettono all’opera e nasce la rotante a doppio stampo.',
          photo: photo('camion.jpg', 'Una soffiatrice blu e gialla su un camion, pronta per la consegna'),
        },
        {
          title: '2015, SeriLin',
          body: 'Serviva una piccola serigrafica per flaconi, veloce da attrezzare. Oggi è alla terza versione.',
          photo: photo('telai2015.jpg', 'Dettaglio della meccanica di una serigrafica in costruzione'),
        },
        {
          title: 'Le gru per CES',
          body: 'L’ufficio tecnico cresce e progetta anche per altri: reach stacker e gru fino a 350 tonnellate.',
          photo: photo('ufficio.jpg', 'Un progettista Bieffegi al lavoro sul modello CAD di una macchina'),
        },
        {
          title: 'Il software in casa',
          body: 'Dopo la pandemia e la crisi dei componenti, lo sviluppo del software passa dall’esterno all’azienda.',
          photo: photo('quadro.jpg', 'Quadro elettrico aperto di una macchina in costruzione'),
        },
        {
          title: 'Oggi, UMI',
          body: 'Un’unica interfaccia, scritta da noi, che accompagna l’operatore passo dopo passo.',
          photo: photo('umi.jpg', 'Pannello operatore con l’interfaccia UMI'),
        },
      ],
    },
    {
      blockType: 'list',
      title: 'Cosa ci guida',
      layout: 'rows',
      background: 'paper',
      items: [
        {
          title: 'Innovazione continua',
          body: 'Una tecnologia nuova ha senso quando risolve un bisogno concreto.',
        },
        {
          title: 'Qualità senza compromessi',
          body: 'Controlli rigorosi su ogni macchina e su ogni servizio.',
        },
        { title: 'Collaborazione', body: 'Le competenze di ognuno diventano un sapere comune.' },
        {
          title: 'Responsabilità',
          body: 'Processi e materiali a basso impatto, tecnologie che consumano meno.',
        },
        {
          title: 'Il cliente al centro',
          body: 'Dal primo disegno all’assistenza, ogni scelta parte da chi userà la macchina.',
        },
      ],
    },
    {
      blockType: 'statement',
      title: 'Lavora con noi',
      body: 'Ora non ci sono posizioni aperte, ma se l’automazione ti appassiona scrivici lo stesso. Raccontaci chi sei, cosa sai fare e allega il CV.',
      background: 'brand',
      link: { label: 'Invia la tua candidatura', href: 'mailto:hr@bieffegi-srl.it' },
    },
  ],
  seo: {
    title: 'L’azienda',
    description:
      'La storia di Bieffegi: tre soci, i loro figli e oltre cento macchine installate in Italia e all’estero, dal 2011 a Lugagnano di Sona.',
  },
};

export const contact: ContactContent = {
  title: 'Che pezzo devi produrre?',
  lead: 'Rispondi a quattro domande: prepariamo noi l’email, tu la controlli e la invii.',
  needs: ['Soffiare', 'Stampare', 'Confezionare', 'Progettare'],
  materials: ['Plastica', 'Vetro', 'Metallo', 'Altro materiale'],
  pieceExample: 'Flacone da 250 ml, altezza 180 mm',
  note: 'Si apre nel tuo programma di posta, dove puoi allegare un disegno o una foto.',
  callTitle: 'Preferisci parlarne?',
  seo: {
    title: 'Contatti',
    description:
      'Racconta il pezzo che devi produrre, scrivi o chiama Bieffegi: via Liguria 59, Lugagnano di Sona (VR), +39 045 60 90 167.',
  },
};
