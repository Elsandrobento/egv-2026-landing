const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const asset = (path: string) => `${BASE_PATH}${path}`;

export type SponsorshipTierId =
  | "Cota Leão — 30.000.000 Kz"
  | "Cota Águia — 18.000.000 Kz"
  | "Informações Gerais";

export interface ScheduleItem {
  time: string;
  badge: string;
  highlightBadge?: string;
  isPrimaryBadge?: boolean;
  title: string;
  subtitle?: string;
  role?: string;
  description?: string;
  officialTheme?: string;
}

export interface Panelist {
  badge: string;
  name: string;
  role: string;
  country?: string;
  topic: string;
}

export interface Speaker {
  id: string;
  name: string;
  initials: string;
  role: string;
  country: string;
  countryCode: "AO" | "BR";
  showFlag?: boolean;
  bioParagraphs: string[];
  image?: string;
  imageAlt: string;
}

export interface EditionMoment {
  number: string;
  icon: string;
  title: string;
  description: string;
  moderatorNote?: string;
  href?: string;
}

export interface Honoree {
  id: string;
  name: string;
  role: string;
  badge: string;
  bioParagraphs: string[];
  image: string;
  imageAlt: string;
}

export interface Moderator {
  id: string;
  name: string;
  initials: string;
  sessionBadge: string;
  role: string;
  bioParagraphs: string[];
  image?: string;
  imageAlt: string;
}

export interface TicketTier {
  id: string;
  badgeTop?: string;
  categoryLabel: string;
  name: string;
  price: string;
  currency: string;
  isFeatured?: boolean;
  isVip?: boolean;
  benefits: string[];
  exclusivityNote?: string;
  ctaLabel: string;
  whatsappMessage: string;
}

export interface PastEdition {
  year: string;
  volLabel: string;
  roman: string;
  title: string;
  description: string;
  mc: string;
  image: string;
  imageAlt: string;
}

export interface SponsorshipTier {
  id: SponsorshipTierId;
  badgeTop?: string;
  categoryLabel: string;
  name: string;
  price: string;
  currency: string;
  isMaster?: boolean;
  description: string;
  ctaLabel: string;
  benefits: {
    highlight: string;
    rest: string;
  }[];
}

export interface GalleryItem {
  id: string;
  tag: string;
  title?: string;
  image: string;
  alt: string;
  layout: "hero-left" | "stack-top" | "stack-bottom" | "bottom-col";
  objectPosition?: string;
}

export const EVENT_DATA = {
  meta: {
    title: "Encontro de Gigantes & Visionários — Vol. IV (2026)",
    description:
      "A mais exclusiva conferência de alta performance, diplomacia corporativa e desenvolvimento pessoal e empresarial em solo africano. 19 de Dezembro de 2026, Hotel Skyna, Luanda.",
    editionBadge: "VOL. IV • EDIÇÃO 2026 • APRESENTADO POR WARISAN MS",
    themeTitle: "A Era do Impacto: Propósito de Vida e Construção de Legado",
    targetDateISO: "2026-12-19T10:00:00+01:00",
    dateDisplay: "19 de Dezembro de 2026",
    timeDisplay: "10h00 – 17h00",
    accreditationDisplay: "(Credenciamento 08h30)",
    venueDisplay: "Hotel Skyna, Luanda • Angola",
    cityCountry: "LUANDA • ANGOLA",
    organizer: "Warisan MS",
    founder: "Magnata Marleyh Selo",
    whatsappNumber: "244928258818",
    phoneDisplay: "+244 928 258 818 / 949 942 810",
    dossierPdfUrl: asset("/docs/dossier-patrocinio-egv-2026.pdf"),
    socials: {
      warisanInstagram: "https://instagram.com/warisan_msproducao",
      warisanHandle: "@warisan_msproducao",
      founderInstagram: "https://instagram.com/magnatamarleyhselo",
      founderHandle: "@magnatamarleyhselo",
    },
  },

  navLinks: [
    { label: "O Evento", href: "#o-evento" },
    { label: "Oradores", href: "#oradores" },
    { label: "Homenagens", href: "#homenageados" },
    { label: "Programa", href: "#programa" },
    { label: "Ingressos", href: "#ingressos" },
    { label: "Patrocínios", href: "#patrocinios" },
    { label: "Galeria", href: "#galeria" },
  ],

  speakers: {
    tag: "Mentes & Liderança • Vol. IV",
    title: "Oradores Confirmados",
    subtitle:
      "Executivos, mentores e especialistas internacionais reunidos em Luanda para partilhar visão estratégica, alta performance e impacto sustentável.",
    items: [
      {
        id: "adilson-paulo",
        name: "Adilson Paulo",
        initials: "AP",
        role: "Executive Director / SGS Angola",
        country: "Angola",
        countryCode: "AO",
        showFlag: false,
        bioParagraphs: [
          "Com uma trajectória de mais de 20 anos, é conhecido como o angolano mais jovem a dirigir uma multinacional do sector petrolífero no país. Director Executivo da SGS Angola, lidera iniciativas de crescimento, eficiência operacional, sustentabilidade e fortalecimento do conteúdo local.",
          "Licenciado em Contabilidade e Gestão, Pós-graduado em Supply Chain pelo CIPS, e detém dois MBA: um em Liderança Industrial e Executiva pela GE University (Nova Iorque) e outro pela London School of International Business.",
          "Para além de português, é fluente em Inglês, francês, Espanhol, Holandês e Afrikaans.",
        ],
        image: asset("/images/orador-adilson-paulo.jpg"),
        imageAlt:
          "Retrato oficial de Adilson Paulo — Executive Director / SGS Angola",
      },
      {
        id: "luciano-santanna",
        name: "Dr. Luciano Sant’Anna",
        initials: "LS",
        role: "Psicanalista Clínico, Trainer em Programação Neurolinguística (PNL) e Especialista em Desenvolvimento Humano e Comportamental",
        country: "Brasil",
        countryCode: "BR",
        showFlag: true,
        bioParagraphs: [
          "Actua no desenvolvimento pessoal e profissional, com foco em inteligência emocional, autoconhecimento, transformação de crenças limitantes e desenvolvimento de mentalidade.",
          "Seu trabalho é direcionado à promoção do equilíbrio emocional, ao fortalecimento das competências individuais e à expansão do potencial humano.",
        ],
        image: asset("/images/orador-luciano-santanna.jpg"),
        imageAlt: "Retrato oficial de Dr. Luciano Sant’Anna — Brasil",
      },
      {
        id: "manuel-domingos",
        name: "Dr. Manuel Domingos",
        initials: "MD",
        role: "Mentor de Liderança, Estrategista em Desenvolvimento Humano de Alta Performance e Autor",
        country: "Angola",
        countryCode: "AO",
        showFlag: false,
        bioParagraphs: [
          "Executivo com anos de experiência consolidada na gestão estratégica de equipas e governança corporativa, o autor e mentor tem dedicado a sua carreira a descodificar o impacto da ciência comportamental, da inteligência emocional e da neurobiologia no ambiente empresarial.",
        ],
        image: asset("/images/orador-manuel-domingos.jpg"),
        imageAlt:
          "Retrato oficial de Dr. Manuel Domingos — Mentor de Liderança e Estrategista",
      },
      {
        id: "henriques-ngolome",
        name: "Henriques Ngolome",
        initials: "HN",
        role: "Jurista, Professor Universitário, Especialista em Educação Empreendedora e Autor",
        country: "Angola",
        countryCode: "AO",
        showFlag: false,
        bioParagraphs: [
          "É Director do Centro de Inovação Social, Incubação e Empreendedorismo da UCAN e Vice-Presidente da Mesa da Assembleia Geral do Banco Caixa Angola.",
          "Conquistou o prémio continental Ecosystem Builder Champion of the Year, nos Africa Startup Ecosystem Builders Awards (ASEB), e é Fundador do MOPCAST.",
          "O seu percurso é marcado pelo compromisso com a formação de pessoas, a criação de oportunidades e a construção de um legado de impacto positivo na sociedade.",
        ],
        image: asset("/images/orador-henriques-ngolome.jpg"),
        imageAlt:
          "Retrato oficial de Henriques Ngolome — Jurista, Professor Universitário e Autor",
      },
      {
        id: "mailand-nguto",
        name: "Mailand Nguto",
        initials: "MN",
        role: "Empresária, Filantropa & Agente de Transformação",
        country: "Angola",
        countryCode: "AO",
        showFlag: false,
        bioParagraphs: [
          "É uma referência em empreendedorismo, estratégia de carreira e desenvolvimento do capital humano.",
          "Licenciada em Contabilidade e Gestão, é mentora de mulheres e fundadora de projectos de impacto social, destacando-se pela sua voz activa na superação de barreiras mentais e no posicionamento estratégico no mercado.",
        ],
        image: asset("/images/orador-mailand-nguto.jpg"),
        imageAlt:
          "Retrato oficial de Mailand Nguto — Empresária, Filantropa e Agente de Transformação",
      },
      {
        id: "asafh-valela",
        name: "Asafh Valela",
        initials: "AV",
        role: "Empreendedor, Conferencista e Consultor de Líderes",
        country: "Angola",
        countryCode: "AO",
        showFlag: false,
        bioParagraphs: [
          "Fundador da Conferência de CEOs, é formado em Gestão de Empresas e possui três negócios desenvolvidos em Angola.",
          "A sua trajectória profissional é marcada pela visão empreendedora, determinação e compromisso com o desenvolvimento de pessoas e organizações.",
          "Há seis anos, lidera o Grupo ROFE, estrutura empresarial que integra três segmentos: Academia DASA, ROFE e BOX CONSULTING.",
        ],
        image: asset("/images/orador-asafh-valela.jpg"),
        imageAlt:
          "Retrato oficial de Asafh Valela — Empreendedor, Conferencista e Consultor de Líderes",
      },
    ] as Speaker[],
  },

  leadership: {
    tag: "Condução Solene & Moderação • Vol. IV",
    title: "Mestre de Cerimónias & Moderadores",
    subtitle:
      "Magnata Marleyh Selo conduz a cerimónia oficial de todo o evento, acompanhada por moderadores dedicados em cada momento estratégico do conclave.",
    host: {
      id: "marleyh-selo",
      name: "Magnata Marleyh Selo",
      initials: "MS",
      sessionBadge:
        "Mestre de Cerimónias & Mentora do Evento • Todo o Conclave",
      role: "Estrategista de Marcas e Posicionamento • Mentora de Executivos e Mulheres Líderes",
      bioParagraphs: [
        "Estrategista de marcas e posicionamento, certificada em Portugal e no Brasil. Mentora de executivos, mulheres líderes e profissionais liberais.",
        "Licenciada em Marketing e em Gestão de Empresas. É Especialista em Comunicação Empresarial e Corporativa pela ENEB (Espanha), pós-graduada em Neuromarketing (Brasil) e mestranda em Marketing.",
        "Escritora pioneira angolana nas áreas de Imagem, Marcas, Comportamento e Etiqueta Empresarial, é autora de mais de 11 livros publicados em Angola, Brasil, Moçambique e Portugal, e é co-autora best-seller por 2 livros brasileiros.",
        "Com mais de 7 prémios e destaques em revistas como Forbes África Lusófona, é Radialista, Formadora Certificada, Palestrante Internacional, Filantropa e Empresária.",
      ],
      image: asset("/images/host-marleyh-selo.jpg"),
      imageAlt:
        "Retrato oficial de Magnata Marleyh Selo — Mestre de Cerimónias & Mentora do Evento",
    } as Moderator,
    moderators: [
      {
        id: "joao-braga",
        name: "João Braga",
        initials: "JB",
        sessionBadge: "Moderador do Debate",
        role: "Consultor de Comunicação e Oratória, Mentor e Autor",
        bioParagraphs: [
          "Licenciado em Logística e Transporte, Especialista em RH e em Neuro-Pedagogia no Brasil. Fundador do Curso de Oratória no CEFOJOR.",
          "É Consultor de executivos angolanos para questões de comunicação e oratória e criador do Clube de Oradores Código 3.",
        ],
        image: asset("/images/moderador-joao-braga.jpg"),
        imageAlt: "Retrato oficial de João Braga — Moderador do Debate",
      },
      {
        id: "anidio-serrote",
        name: "Anídio Serrote",
        initials: "AS",
        sessionBadge: "Moderador • Painel dos Homenageados",
        role: "Formador, Palestrante, Mentor, Consultor e Autor",
        bioParagraphs: [
          "Especialista em Gestão, Contabilidade e Desenvolvimento de Negócios com mais de 15 anos de experiência dedicada a transformar conhecimento em estratégia e acção.",
        ],
        image: asset("/images/moderador-anidio-serrote.jpg"),
        imageAlt:
          "Retrato oficial de Anídio Serrote — Moderador Painel dos Homenageados",
      },
    ] as Moderator[],
  },

  editionMoments: {
    tag: "Arquitectura da 4ª Edição • Vol. IV",
    title: "5 Momentos Distintos de Alto Impacto",
    items: [
      {
        number: "01",
        icon: "mic_external_on",
        title: "Sessão Oradores",
        description:
          "Palestras a solo de liderança, estratégia e alta performance.",
        href: "#oradores",
      },
      {
        number: "02",
        icon: "forum",
        title: "Sessão Debate",
        description:
          "Confronto construtivo de ideias entre executivos e decisores.",
        moderatorNote: "Moderador: João Braga",
        href: "#moderacao",
      },
      {
        number: "03",
        icon: "groups",
        title: "Painel de Discussão",
        description:
          "Diálogo trilateral Angola, Brasil e Moçambique sobre impacto sustentável.",
        href: "#programa",
      },
      {
        number: "04",
        icon: "workspace_premium",
        title: "Secção Homenagens",
        description:
          "Tributo solene aos 6 oradores pioneiros da 1ª Edição (2023).",
        moderatorNote: "Moderador: Anídio Serrote",
        href: "#homenageados",
      },
      {
        number: "05",
        icon: "business_center",
        title: "Clínica de Negócios",
        description:
          "Diagnóstico prático, mentoria executiva e soluções empresariais.",
        href: "#programa",
      },
    ] as EditionMoment[],
  },

  honorees: {
    tag: "Tributo Solene • Oradores da 1ª Edição (2023)",
    title: "Homenageados do Vol. IV",
    subtitle:
      "Seis personalidades que estiveram no palco inaugural em 2023 e ajudaram a erguer os alicerces deste movimento recebem, na 4ª Edição, a homenagem solene pelo seu contributo histórico.",
    items: [
      {
        id: "geraldo-dala",
        name: "Dr. Geraldo Dala",
        role: "Escritor | Gestor Bancário | Conferencista | Empreendedor | Comunicador | Mentor de Liderança Juvenil",
        badge: "Homenageado • Vol. I (2023)",
        bioParagraphs: [
          "Geraldo Dala é uma personalidade angolana cuja trajectória se distingue nas áreas da banca, da literatura, do empreendedorismo, da comunicação e da intervenção social.",
          "É licenciado em Gestão Bancária e Seguros, pós-graduado em Gestão na Banca e mestre em Economia Monetária e Financeira.",
          "Actualmente, exerce funções de Director-Adjunto da Direcção Comercial do Banco Valor.",
        ],
        image: asset("/images/homenageado-geraldo-dala.jpg"),
        imageAlt:
          "Retrato oficial de Dr. Geraldo Dala — Homenageado Vol. I (2023)",
      },
      {
        id: "daniel-vunge",
        name: "Daniel Vunge",
        role: "Educador Financeiro, Especialista em Finanças & Autor Best-seller",
        badge: "Homenageado • Vol. I (2023)",
        bioParagraphs: [
          "Daniel Vunge, educador financeiro, especialista em Finanças, autor do aclamado Best-seller “A Doença do Dinheiro” e Director da Agodan Consultoria.",
          "Com mais de 12 mil cópias vendidas e milhares de pessoas formadas, é a principal referência em Inteligência Financeira e prosperidade com propósito em Angola.",
          "Um pilar histórico que marcou a fundação deste movimento.",
        ],
        image: asset("/images/homenageado-daniel-vunge.jpg"),
        imageAlt:
          "Retrato oficial de Daniel Vunge — Homenageado Vol. I (2023)",
      },
      {
        id: "francisco-destino",
        name: "Francisco Destino",
        role: "Sociólogo & Consultor Estratégico de Liderança",
        badge: "Homenageado • Vol. I (2023)",
        bioParagraphs: [
          "Distinguido internacionalmente como um dos 100 Ícones da Paz Mais Notáveis de África, é Director-Geral do Grupo Franstel e Mestre em Estudos Africanos.",
          "Com mais de 15 anos de experiência e mais de mil líderes formados, o conceituado Mental Coach molda a alta performance e redefine paradigmas institucionais no mercado angolano.",
        ],
        image: asset("/images/homenageado-francisco-destino.jpg"),
        imageAlt:
          "Retrato oficial de Francisco Destino — Homenageado Vol. I (2023)",
      },
      {
        id: "ndongala-nsiala",
        name: "Eng. Ndongala Nsiala",
        role: "Engenheiro de Petróleos, Master Coach Financeiro e Escritor",
        badge: "Homenageado • Vol. I (2023)",
        bioParagraphs: [
          "Engenheiro de Petróleos e detentor de um MBA em Gestão de Empresas, alia o rigor à mentoria de alta performance.",
          "Como Master Coach Financeiro (com mais de 2.000 horas de prática) e autor dos livros “Hábitos que Enriquecem I & II”, é o criador da conceituada palestra “Diversificação de Rendas”.",
        ],
        image: asset("/images/homenageado-ndongala-nsiala.jpg"),
        imageAlt:
          "Retrato oficial de Eng. Ndongala Nsiala — Homenageado Vol. I (2023)",
      },
      {
        id: "marco-patrice-victor",
        name: "Marco Patrice Victor",
        role: "Pioneiro do Coaching em Angola, Palestrante Internacional, Mentor Corporativo e Autor",
        badge: "Homenageado • Vol. I (2023)",
        bioParagraphs: [
          "Director-Geral da Coaching Angola. Criador do prestigiado método PRIDE. Com formação nos EUA e um percurso marcado pelo desenvolvimento mental de atletas de elite e grandes executivos, é o grande pioneiro e mentor que introduziu a cultura do Coaching transformador no mercado angolano, autor, palestrante internacional e mentor corporativo.",
        ],
        image: asset("/images/homenageado-marco-patrice-victor.jpg"),
        imageAlt:
          "Retrato oficial de Marco Patrice Victor — Homenageado Vol. I (2023)",
      },
      {
        id: "zacarias-samba",
        name: "Dr. Zacarias Samba",
        role: "Conferencista Internacional, Mentor, Doutorado em Ciências Empresariais e Autor",
        badge: "Homenageado • Vol. I (2023)",
        bioParagraphs: [
          "Conferencista Internacional, Mentor, Doutorado em Ciências Empresariais e distinguido internacionalmente como Académico Imortal no Brasil. É investigador científico, professor universitário e gestor de formação profissional na Sociedade Mineira de Catoca. Autor de mais de 6 livros de referência e especialista em liderança adaptativa.",
        ],
        image: asset("/images/homenageado-zacarias-samba.jpg"),
        imageAlt:
          "Retrato oficial de Dr. Zacarias Samba — Homenageado Vol. I (2023)",
      },
    ] as Honoree[],
  },

  hero: {
    eyebrow: "VOL. IV • EDIÇÃO 2026 • APRESENTADO POR WARISAN MS",
    titleLine1: "Encontro de Gigantes",
    titleLine2: "& Visionários",
    subtitle:
      "Juntos, podemos transformar visão em legado. A mais exclusiva conferência de alta performance, diplomacia corporativa e desenvolvimento pessoal e empresarial em solo africano.",
    countdownTitle: "Contagem Regressiva para a Abertura",
    countdownBadge: "19 DE DEZEMBRO • 10H00",
    primaryCta: "Solicitar Patrocínio",
    secondaryCta: "Explorar Programa",
  },

  about: {
    tag: "SOBRE O MOVIMENTO",
    title: "A Visão por Trás do Conclave",
    officialText:
      "O 'Encontro de Gigantes & Visionários' é uma conferência anual de alta performance de desenvolvimento pessoal e empresarial organizada pela produtora Warisan MS e idealizada pela estrategista de imagem e branding pessoal Magnata Marleyh Selo.",
    complementaryText:
      "Ao longo de quatro edições históricas, o conclave consolidou-se como o ponto de convergência definitivo entre líderes governamentais, conselhos de administração, diplomatas e empreendedores visionários de Angola, Brasil e Moçambique — aliando rigor executivo, responsabilidade social corporativa e legado literário permanente.",
    founderName: "Magnata Marleyh Selo",
    founderTitle: "Idealizadora & Promotora Geral • Strategist de Imagem & Branding Pessoal",
    producerName: "Warisan MS",
    producerRole: "Formação, Consultoria & Produção de Eventos Executivos",
    founderPortrait: asset("/images/host-marleyh-selo.jpg"),
    stagePhoto: asset("/images/galeria-trofeus-outdoor.jpg"),
    poster2026: asset("/images/egv-2026-poster.png"),
    pillars: [
      {
        number: "IV",
        label: "Edições Consecutivas",
        detail: "2023 • 2024 • 2025 • 2026",
      },
      {
        number: "03",
        label: "Nações Lusófonas",
        detail: "Angola • Brasil • Moçambique",
      },
      {
        number: "100%",
        label: "Audiência Decisora",
        detail: "Executivos, Governantes & Líderes",
      },
    ],
  },

  program: {
    tag: "Solene Ordem de Trabalhos",
    title: "Programa Oficial — 19 de Dezembro",
    subtitle:
      "Uma jornada intensiva de conhecimento, conexões estratégicas e diplomacia empresarial no prestigiado Hotel Skyna, Luanda.",
    morningSchedule: [
      {
        time: "08h30 – 09h50",
        badge: "Recepção VIP",
        title: "Recepção e Cadastramento dos Convidados",
        description:
          "Welcome coffee de boas-vindas, entrega das credenciais oficiais e circulação no lounge diplomático do Hotel Skyna.",
      },
      {
        time: "10h00",
        badge: "Sessão Inaugural",
        title: "Abertura Oficial dos Trabalhos",
        description:
          "Discurso solene de boas-vindas e apresentação da visão estratégica da 4ª Edição pelo Dr. Zacarias Samba.",
      },
      {
        time: "10h15",
        badge: "Governo de Angola",
        isPrimaryBadge: true,
        highlightBadge: "Intervenção Governamental",
        title: "Sua Excelência Representante do Governo de Angola",
        officialTheme:
          "“O Papel das políticas públicas na promoção do investimento e do desenvolvimento económico sustentável.”",
      },
      {
        time: "10h45",
        badge: "Keynote Internacional",
        title: "Dra. Esperança Matsimbe",
        subtitle: "(Moçambique)",
        role: "Presidente do Conselho Directivo Nacional da AMODEFA",
        officialTheme:
          "“Liderança com Propósito: O Poder de Transformar Vidas e Comunidades.”",
      },
      {
        time: "11h15",
        badge: "Mensagem da Host",
        isPrimaryBadge: true,
        title: "Magnata Marleyh Selo",
        subtitle: "(Promotora Geral)",
        description:
          "Notas oficiais de abertura: “Construindo Pontes Indestrutíveis entre Gigantes e Visionários.”",
      },
    ] as ScheduleItem[],

    highLevelPanel: {
      eyebrow: "Destaque Central • Conexão Trilateral",
      title: "PAINEL DE ALTO NÍVEL",
      countries: "Angola • Brasil • Moçambique",
      time: "11h25 – 13h30",
      themeLabel: "Tema Magno em Debate",
      themeTitle:
        "“Responsabilidade Social das Empresas: Compromissos, Impacto e Desenvolvimento Sustentável em África”",
      panelists: [
        {
          badge: "Painelista 01 • Moçambique",
          name: "Dra. Esperança Matsimbe",
          role: "Presidente do Conselho Directivo Nacional da AMODEFA (Moçambique)",
          topic:
            "“Parcerias entre Empresas e Organizações da Sociedade Civil: Da Intenção ao Impacto Social Real.”",
        },
        {
          badge: "Painelista 02 • Angola",
          name: "Dr. Zacarias Samba",
          role: "Angola",
          topic:
            "“Responsabilidade Social como Estratégia de Crescimento e Reputação Empresarial Perene.”",
        },
        {
          badge: "Painelista 03 • Brasil",
          name: "Dr. Luciano Sant’Anna",
          role: "Representante Empresarial do Brasil",
          country: "BR",
          topic:
            "“Investimento Social Privado: Criação de Oportunidades Concretas para Mulheres e Jovens.”",
        },
        {
          badge: "Painelista 04 • Institucional",
          name: "Dr. Manuel Domingos",
          role: "Representante Institucional",
          topic:
            "“Sustentabilidade e Desenvolvimento das Comunidades: Desafios e Oportunidades Estratégicas.”",
        },
      ] as Panelist[],
    },

    afternoonSchedule: [
      {
        time: "13h40",
        badge: "Networking Privado",
        title: "Almoço Executivo de Conexões de Alto Nível",
        description:
          "Gastronomia refinada do Hotel Skyna reservada a titulares de cotas empresariais, oradores e convidados de honra.",
      },
      {
        time: "14h30",
        badge: "Cerimonial",
        title: "Momento Solene de Homenagem",
        description:
          "Reconhecimento formal a trajetórias empresariais pioneiras que dignificam a economia angolana.",
      },
      {
        time: "15h20",
        badge: "Performance",
        title: "Momento Cultural & Artístico",
        description:
          "Expressão artística refinada em celebração da ancestralidade e da sofisticação contemporânea africana.",
      },
      {
        time: "15h40",
        badge: "Protocolo Institucional",
        isPrimaryBadge: true,
        title: "Atribuição de Troféus Internacionais & Assinatura de Acordos",
        description:
          "Entrega oficial de distinções de mérito aos oradores estrangeiros e assinatura de memorandos de cooperação bilateral.",
      },
      {
        time: "16h15",
        badge: "Interacção Plenária",
        title: "Sessão Exclusiva de Q&A com a Plateia VIP",
        description:
          "Diálogo aberto e direto com líderes governamentais e painelistas internacionais.",
      },
      {
        time: "17h00",
        badge: "Conclusão Solene",
        title: "Considerações Gerais e Encerramento Oficial",
        description:
          "Palavras finais pela organização Warisan MS, foto de família com titulares VIP e distribuição dos exemplares protocolares.",
      },
    ] as ScheduleItem[],
  },

  legacy: {
    tag: "Cronologia e História",
    title: "O Legado Construído",
    description:
      "A evolução contínua de um evento pioneiro que redefiniu o padrão das conferências executivas em Angola e consolidou alianças transatlânticas.",
    editions: [
      {
        year: "2023",
        volLabel: "2023 • VOL. I",
        roman: "I",
        title: "Propósito, Foco e Finanças Pessoais",
        description:
          "O marco inicial do evento. A estruturação dos alicerces comportamentais e da inteligência financeira para líderes em ascensão.",
        mc: "Magnata Marleyh Selo",
        image: asset("/images/legado-vol-1.jpg"),
        imageAlt:
          "Registo fotográfico oficial da 1ª Edição do Encontro de Gigantes e Visionários (Vol. I - 2023) em Luanda",
      },
      {
        year: "2024",
        volLabel: "2024 • VOL. II",
        roman: "II",
        title: "Liderança, Negócios e Ética Corporativa",
        description:
          "Expansão para o tecido empresarial sénior, atraindo quadros bancários e instituições estatais com foco em integridade e crescimento duradouro.",
        mc: "Edusa Chindecasse",
        image: asset("/images/legado-vol-2.jpg"),
        imageAlt:
          "Registo fotográfico oficial da 2ª Edição do Encontro de Gigantes e Visionários (Vol. II - 2024) em Luanda",
      },
      {
        year: "2025",
        volLabel: "2025 • VOL. III",
        roman: "III",
        title: "Oratória, Marketing Estratégico e Comunicação",
        description:
          "A consagração perante a elite executiva e a imprensa nacional, chancelando o fórum como referência magna no calendário corporativo luandense.",
        mc: "Stela de Carvalho",
        image: asset("/images/legado-vol-3.jpg"),
        imageAlt:
          "Registo fotográfico oficial da 3ª Edição do Encontro de Gigantes e Visionários (Vol. III - 2025) em Luanda",
      },
    ] as PastEdition[],
  },

  ecosystem: {
    tag: "Ativos Intelectuais & Media de Prestígio",
    title: "Ecossistema Editorial Permanente",
    subtitle:
      "Mais do que uma conferência de um dia, o Encontro de Gigantes & Visionários perpetua a autoridade dos seus patrocinadores através de duas publicações físicas de colecionador distribuídas à elite executiva.",
    book: {
      badge: "ATIVIDADE LITERÁRIA • CO-AUTORIA INTERNACIONAL",
      title: "Livro “Todo Gigante é um Visionário”",
      subtitle: "Obra Literária Oficial de Co-autoria Internacional",
      description:
        "Uma antologia executiva que eterniza as visões de liderança, gestão e impacto social dos grandes protagonistas do movimento. Um ativo físico perene entregue em mãos a líderes governamentais, conselhos de administração e parceiros VIP.",
      highlights: [
        {
          label: "Contracapa Institucional",
          text: "Chancela e identidade visual dos patrocinadores oficiais em destaque nobre na contracapa da obra.",
        },
        {
          label: "Páginas de Agradecimento & Tributo",
          text: "Página especial dedicada ao legado e reconhecimento institucional da marca patrocinadora no miolo do livro.",
        },
        {
          label: "Lote Literário Corporativo",
          text: "Entrega de 50 exemplares físicos (Cota Leão) ou 25 exemplares (Cota Águia) para ações de relações públicas com clientes VIP.",
        },
      ],
    },
    magazine: {
      badge: "PUBLICAÇÃO EXECUTIVA • IMPRENSA DE LUXO",
      title: "Revista Realeza Business",
      subtitle: "A Crónica da Liderança, Finanças e Poder Corporativo",
      description:
        "A revista oficial de negócios do ecossistema Warisan MS. Com direção de arte digna de monografias financeiras internacionais, oferece cobertura editorial exclusiva e reportagens de perfil presencial com os líderes das marcas patrocinadoras.",
      sections: [
        {
          tag: "COTA LEÃO • GRANDE MATÉRIA",
          title: "Entrevista Exclusiva de Capa",
          text: "Produção de entrevista presencial de perfil com o PCA ou Administrador da empresa patrocinadora Master para protagonizar a Capa da edição (+5 exemplares de colecionador).",
        },
        {
          tag: "CADERNO ESPECIAL I",
          title: "Secção “Por trás da coroa”",
          text: "Retrato íntimo da filosofia de comando, decisões críticas e visão humana dos executivos que lideram as maiores instituições do país.",
        },
        {
          tag: "CADERNO ESPECIAL II",
          title: "Secção “Trono das Finanças”",
          text: "Análise estratégica dedicada a investimentos, produtos financeiros, governança corporativa e impacto económico sustentável.",
        },
      ],
    },
  },

  sponsorship: {
    tag: "Aliança Estratégica",
    quote:
      "“Acreditamos que as grandes marcas não se limitam a apoiar iniciativas: fazem parte das histórias que inspiram, transformam e deixam uma marca no futuro.”",
    tiers: [
      {
        id: "Cota Leão — 30.000.000 Kz",
        badgeTop: "Mais Exclusivo • Master",
        categoryLabel: "Patrocínio Master",
        name: "COTA LEÃO",
        price: "30.000.000,00",
        currency: "Kwanzas (Kz)",
        isMaster: true,
        description:
          "A mais elevada distinção corporativa do evento. Concede soberania oratória, visibilidade absoluta em todos os pontos de contacto físicos e literários e prerrogativas executivas supremas.",
        ctaLabel: "Solicitar Cota Leão (Master)",
        benefits: [
          {
            highlight: "Discurso de Marca (5 min)",
            rest: ", citação de honra exclusiva pela Host e assento oficial como orador do conclave.",
          },
          {
            highlight: "Área Privilegiada e Exclusiva",
            rest: " de exposição e ativação sensorial no lobby nobre do Hotel Skyna.",
          },
          {
            highlight: "Presença Máxima em Mídia:",
            rest: " Contracapa + página especial no livro memorial, Cubos de Palco, Backdrop, Outdoor e Digital.",
          },
          {
            highlight: "Vídeo Institucional de até 5 minutos",
            rest: " projetado nos ecrãs de LED de alta definição do plenário.",
          },
          {
            highlight: "Capa da Revista Realeza Business",
            rest: " dedicada à liderança da sua empresa (+5 exemplares protocolares).",
          },
          {
            highlight: "Certificado de Mérito de Honra",
            rest: " + 50 exemplares físicos do livro Todo Gigante é um Visionário.",
          },
          {
            highlight: "Acreditações & Gala:",
            rest: " 15 Passes VIP, 7 Passes Platina, 20 Passes Empreendedores + Jantar VIP exclusivo com oradores para 3 executivos.",
          },
        ],
      },
      {
        id: "Cota Águia — 18.000.000 Kz",
        categoryLabel: "Patrocínio Corporativo",
        name: "COTA ÁGUIA",
        price: "18.000.000,00",
        currency: "Kwanzas (Kz)",
        isMaster: false,
        description:
          "Posicionamento estratégico refinado para companhias que ambicionam protagonismo na discussão da responsabilidade social e forte penetração na rede decisória.",
        ctaLabel: "Solicitar Cota Águia (Corporativo)",
        benefits: [
          {
            highlight: "Locução Institucional (5 min)",
            rest: " durante o conclave + assento assegurado como debatedor de honra no painel.",
          },
          {
            highlight: "Espaço de Activação Comercial",
            rest: " partilhado em zona nobre de passagem dos delegados no Hotel Skyna.",
          },
          {
            highlight: "Visibilidade de Marca:",
            rest: " Logotipo na contracapa + menção inicial no livro memorial, LED nos intervalos, Cubos, Outdoor e Digital.",
          },
          {
            highlight: "Entrevista Especial de Perfil",
            rest: " nas secções “Por trás da coroa” ou “Trono das Finanças” da Realeza Business (+3 exemplares).",
          },
          {
            highlight: "Certificado de Mérito Oficial",
            rest: " + 25 exemplares impressos do livro Todo Gigante é um Visionário.",
          },
          {
            highlight: "Acreditações & Gala:",
            rest: " 10 Passes VIP, 5 Passes Platina, 15 Passes Empreendedores + Jantar pós-conferência para 2 representantes institucionais.",
          },
        ],
      },
    ] as SponsorshipTier[],
  },

  gallery: {
    tag: "Registo Fotográfico & Media",
    title: "Galeria de Impacto",
    mediaPartnerBadge: "Cobertura Oficial & Destaque de Imprensa:",
    mediaPartnerName: "Platina Line",
    items: [
      {
        id: "palco-trofeus",
        tag: "O Palco dos Gigantes • Vol. III",
        title: "Cerimónia de Outorga de Troféus & Outdoor Oficial • Luanda",
        image: asset("/images/galeria-trofeus-outdoor.jpg"),
        alt: "Outdoor oficial e entrega de troféus em palco com Magnata Marleyh Selo, Dr. Zacarias Samba, Igor Benza, Ernesto Bartolomeu, Ndongala Nsiala e Ayaz Hassam",
        layout: "hero-left",
        objectPosition: "center center",
      },
      {
        id: "plenaria-vol3",
        tag: "Plenária Magna • Liderança em Foco",
        title: "Auditório Repleto de Decisores e Empreendedores",
        image: asset("/images/galeria-plenaria-vol3.jpg"),
        alt: "Plateia executiva focada durante sessão plenária do Encontro de Gigantes e Visionários Vol. III",
        layout: "stack-top",
        objectPosition: "center center",
      },
      {
        id: "networking-vip",
        tag: "Diplomacia & Networking de Alto Nível",
        title: "Igor Benza, Stela de Carvalho & Ernesto Bartolomeu",
        image: asset("/images/galeria-networking-vip.jpg"),
        alt: "Igor Benza, Stela de Carvalho e Ernesto Bartolomeu em momento de networking VIP no Encontro de Gigantes e Visionários",
        layout: "stack-bottom",
        objectPosition: "center top",
      },
      {
        id: "imprensa-vol1",
        tag: "Destaque Imprensa • Platina Line (1ª Edição)",
        title: "Marleyh Selo junta experts do Desenvolvimento Pessoal",
        image: asset("/images/galeria-platinaline-vol1.jpg"),
        alt: "Notícia oficial Platina Line da 1ª Edição do Encontro de Gigantes e Visionários idealizado por Marleyh Selo",
        layout: "bottom-col",
        objectPosition: "center top",
      },
      {
        id: "imprensa-vol2",
        tag: "Destaque Imprensa • Platina Line (2ª Edição)",
        title: "Liderança, Inteligência Financeira, Negócios e Ética",
        image: asset("/images/galeria-platinaline-vol2.jpg"),
        alt: "Notícia oficial Platina Line da 2ª Edição da conferência Encontro de Gigantes",
        layout: "bottom-col",
        objectPosition: "center top",
      },
    ] as GalleryItem[],
  },

  tickets: {
    tag: "Acreditação Oficial • Hotel Skyna, Luanda",
    title: "Ingressos — Vol. IV (2026)",
    subtitle:
      "Garanta o seu lugar na 4ª Edição do Encontro de Gigantes & Visionários. Lugares limitados consoante a categoria de acesso.",
    items: [
      {
        id: "empreendedor",
        categoryLabel: "Acesso 01 • Geral",
        name: "INGRESSO EMPREENDEDOR",
        price: "23.590",
        currency: "Akz",
        benefits: [
          "Acesso ao evento",
          "Certificado de participação",
          "Brinde",
        ],
        ctaLabel: "Comprar Ingresso Empreendedor",
        whatsappMessage:
          "Olá! Gostaria de comprar o *INGRESSO EMPREENDEDOR (23.590 Akz)* para o Encontro de Gigantes & Visionários — Vol. IV (19 de Dezembro de 2026, Hotel Skyna, Luanda).",
      },
      {
        id: "vip",
        badgeTop: "Experiência Preferencial",
        categoryLabel: "Acesso 02 • Executivo",
        name: "INGRESSO VIP",
        price: "51.590",
        currency: "Akz",
        isVip: true,
        benefits: [
          "Acesso ao evento",
          "Lugar preferencial reservado",
          "Coffee break",
          "Brinde de 1 Livro",
          "Certificado de participação",
          "Material de apoio corporativo (Capa com papel e caneta)",
        ],
        ctaLabel: "Comprar Ingresso VIP",
        whatsappMessage:
          "Olá! Gostaria de comprar o *INGRESSO VIP (51.590 Akz)* para o Encontro de Gigantes & Visionários — Vol. IV (19 de Dezembro de 2026, Hotel Skyna, Luanda).",
      },
      {
        id: "platina",
        badgeTop: "Exclusivo • 15 Pessoas",
        categoryLabel: "Acesso 03 • Soberano",
        name: "INGRESSO PLATINA",
        price: "151.590",
        currency: "Akz",
        isFeatured: true,
        benefits: [
          "Acesso ao evento",
          "Lugares de honra nas primeiras filas",
          "Coffee break privado com os oradores",
          "1 exemplar do Livro “Todo O Gigante é Um Visionário”",
          "Brinde corporativo “agenda + caneta”",
          "Jantar exclusivo com os oradores no Hotel Skyna",
        ],
        exclusivityNote: "Nota: exclusivo para 15 Pessoas",
        ctaLabel: "Comprar Ingresso Platina",
        whatsappMessage:
          "Olá! Gostaria de comprar o *INGRESSO PLATINA (151.590 Akz)* para o Encontro de Gigantes & Visionários — Vol. IV (19 de Dezembro de 2026, Hotel Skyna, Luanda).",
      },
    ] as TicketTier[],
  },

  closing: {
    eyebrow: "Conclave de Liderança • Hotel Skyna 2026",
    titlePart1: "“O próximo capítulo de grandes conquistas",
    titlePart2: "pode ser escrito consigo.”",
    subtitle:
      "Garanta o posicionamento institucional da sua marca no maior encontro de líderes de Angola e África Lusófona. Disponibilidade estritamente limitada por cota.",
    primaryCta: "Falar com a Organização (Warisan MS)",
    secondaryCta: "Descarregar Dossier Executivo",
    footerMeta: [
      "Hotel Skyna • Luanda",
      "19 Dezembro 2026",
      "Warisan MS Produção",
    ],
  },
};
