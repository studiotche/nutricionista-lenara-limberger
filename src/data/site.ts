// Fontes dos dados (consultadas em dez/2026):
// - Perfil no Google ("Nutricionista Lenara Limberger - Esportiva / Clínica e Emagrecimento natural"):
//   endereço, telefone, horários (seg. a sex., 8h30 às 19h), acessibilidade, formas de pagamento,
//   nota 5,0 (60 avaliações), depoimentos e as fotos da Lenara.
// - Placa da porta do consultório (foto no perfil do Google): "Nutrição de Resultado" e CRN2 11135.
// - Instagram @lenaralimbergernutri: identidade visual (preto e dourado dos destaques, com rosa nos detalhes) e bio ("Nutricionista
//   Esportiva e Clínica · 3ª Especialização Funcional Integrativa · Saúde, emagrecimento e hipertrofia
//   de forma prática · 13 anos no mercado").

const googleProfile =
  "https://www.google.com/maps/place/Nutricionista+Lenara+Limberger+-+Esportiva+%2F+Cl%C3%ADnica+e+Emagrecimento+natural/@-29.8469521,-51.1726897,17z/data=!4m6!3m5!1s0x95196fd41a0bf1c3:0x44f4c1458fcf1c73!8m2!3d-29.8469521!4d-51.1726897!16s%2Fg%2F11h_1qhhnm";

export const site = {
  name: "Lenara Limberger",
  shortName: "Nutri Lenara",
  role: "Nutricionista",
  fullRole: "Nutricionista esportiva e clínica",
  city: "Esteio",
  state: "RS",
  region: "Esteio · Centro",
  neighborhood: "Centro",
  crn: "CRN2 11135",
  credentials:
    "Nutricionista · CRN2 11135 · Nutrição Esportiva e Clínica · Funcional Integrativa · 13 anos de atuação",
  phoneDisplay: "(51) 99984-8290",
  phoneLink: "5551999848290",
  telLink: "tel:+5551999848290",
  // TODO: confirmar um e-mail de contato com a profissional (fica de fora do site enquanto vazio).
  email: "",
  instagram: "https://www.instagram.com/lenaralimbergernutri/",
  // Sem página no Facebook nem perfil no Doctoralia confirmados: os links ficam de fora enquanto vazios.
  facebook: "",
  doctoralia: "",
  hours: [
    {
      days: "Segunda a sexta",
      time: "8h30 às 19h · Hora marcada pelo WhatsApp",
    },
  ],
  googleProfile,
  googleRating: {
    score: "5,0",
  },
  geo: {
    latitude: -29.8469521,
    longitude: -51.1726897,
  },
  streetAddress: "Av. Padre Claret, 196, Sala 302",
  postalCode: "93280-260",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-29.8469521,-51.1726897&z=17&hl=pt-BR&output=embed",
  mapsUrl: googleProfile,
  seo: {
    title: "Nutricionista em Esteio | Lenara Limberger · Esportiva, Clínica e Emagrecimento",
    description:
      "Nutricionista em Esteio/RS. Lenara Limberger (CRN2 11135): nutrição esportiva e clínica, emagrecimento natural e hipertrofia de forma prática, com 13 anos de experiência. Consultório no Centro de Esteio.",
    url: "https://studiotche.github.io/nutricionista-lenara-limberger/",
    // Imagem de compartilhamento própria: o fundo do hero é bem largo (3400×1000) e cortaria mal nas prévias de link.
    ogImage: "/assets/images/og-lenara-limberger.webp",
  },
  hero: {
    eyebrow: "Nutrição esportiva e clínica · Centro de Esteio",
    title: "Nutricionista em Esteio, Lenara Limberger",
    titleHighlight: "Lenara Limberger",
    floatingKicker: "13 anos de",
    floatingTitle: "nutrição de resultado.",
    description:
      "Saúde, emagrecimento e hipertrofia de forma prática: um plano alimentar feito para a sua rotina e o seu objetivo, com olhar funcional e integrativo, no Centro de Esteio.",
  },
  about: {
    eyebrow: "Muito prazer, sou a Lenara!",
    title: "Nutrição de resultado, de forma prática",
    titleHighlight: "de forma prática",
    paragraphs: [
      "Sou nutricionista esportiva e clínica há 13 anos e sigo me especializando: a minha terceira especialização é em nutrição funcional integrativa.",
      "Acompanho quem quer emagrecer, ganhar massa muscular e cuidar da saúde, com planos alimentares práticos, pensados para a rotina e a realidade de cada pessoa. Sem fórmulas mágicas: com conhecimento, incentivo e acompanhamento a cada retorno.",
      "Atendo no meu consultório no Centro de Esteio, na Av. Padre Claret, com hora marcada pelo WhatsApp.",
    ],
    monogram: "LL",
    monogramCaption: "nutrição de resultado",
  },
  trust: [
    "13 anos de nutrição de resultado",
    "Esportiva, clínica e funcional integrativa",
    "Nota 5,0 em 60 avaliações no Google",
  ],
  // Textos alternativos das quatro imagens que mudam por cliente.
  alts: {
    hero: "Nutricionista Lenara Limberger, de blazer rosa e blusa branca, sorrindo e apontando para o lado",
    about: "Nutricionista Lenara Limberger, de jaleco branco, sorrindo",
    consultorio:
      "Nutricionista Lenara Limberger na mesa do consultório, com o notebook e a janela ao fundo, no Centro de Esteio",
    atendimento: "Nutricionista Lenara Limberger treinando na academia",
  },
  assets: {
    logo: "/assets/images/logo-nutricionista-lenara-limberger.svg",
    logoWhite: "/assets/images/logo-nutricionista-lenara-limberger-branco.svg",
    hero: "/assets/images/hero-lenara-limberger.webp",
    heroMobile: "/assets/images/hero-mobile-lenara-limberger.webp",
    about: "/assets/images/sobre-lenara-limberger.webp",
    processBg: "/assets/images/fundo-folhas-lenara-limberger.webp",
    favicon: "/assets/images/favicon-lenara-limberger.webp",
    consultorio: "/assets/images/consultorio-lenara-limberger.webp",
    atendimento: "/assets/images/atendimento-lenara-limberger.webp",
  },
} as const;

export const specialties = [
  {
    number: "01",
    icon: "/assets/images/maca.svg",
    title: "Emagrecimento Natural",
    text: "Emagrecimento com reeducação alimentar e sem fórmulas mágicas: um plano possível de seguir, que respeita a sua rotina e o seu gosto.",
  },
  {
    number: "02",
    icon: "/assets/images/corrida.svg",
    title: "Nutrição Esportiva e Hipertrofia",
    text: "Alimentação para ganho de massa muscular, desempenho e recuperação, alinhada aos seus treinos e ao seu objetivo.",
  },
  {
    number: "03",
    icon: "/assets/images/folha.svg",
    title: "Nutrição Clínica e Funcional Integrativa",
    text: "Um olhar integrativo para exames, sono, intestino e saúde hormonal, com orientações baseadas no seu objetivo e na sua história.",
  },
] as const;

export const pillars = [
  {
    title: "Escuta e avaliação",
    text: "Uma consulta sem pressa, para entender a sua rotina, o seu histórico, os seus exames e o seu objetivo.",
    icon: "/assets/images/pessoas.svg",
  },
  {
    title: "Plano prático",
    text: "Prescrições baseadas no seu objetivo, na sua rotina e no seu dia a dia, simples de seguir.",
    icon: "/assets/images/alvo.svg",
  },
  {
    title: "Acompanhamento e incentivo",
    text: "Retornos para ajustar o plano, tirar dúvidas e celebrar cada conquista rumo ao seu objetivo.",
    icon: "/assets/images/pagina.svg",
  },
] as const;

// Avaliações reais do perfil da Lenara no Google (nota 5,0 · 60 avaliações).
// Textos das pacientes, só com ajustes de pontuação e digitação, e sem os emojis.
export const testimonials: {
  name: string;
  city?: string;
  dateTime?: string;
  text: string;
  profile?: string;
}[] = [
  {
    name: "Paula Folmer",
    text: "Uma profissional atenciosa, dedicada e muito comprometida, que nos acolhe, escuta e orienta com carinho e profissionalismo. Transmite segurança, respeita nossas individualidades e torna o processo de cuidar da saúde mais leve e possível. Sou muito grata pelo acompanhamento e por todo o incentivo. Recomendo de olhos fechados!",
    profile: site.googleProfile,
  },
  {
    name: "Gabriela Oliveira",
    text: "Uma super profissional. Dedicada e atenciosa. Realiza as consultas sem pressa, explicando cada detalhe. Possui muito conhecimento e nos dá a tranquilidade de saber que estamos sendo orientados por quem sabe o que está fazendo. Recomendo sem sombra de dúvidas.",
    profile: site.googleProfile,
  },
  {
    name: "Fabricio Benazzi",
    text: "Excelente profissional! Trata de forma prática, integrada e consciente cada paciente. Suas prescrições são baseadas no objetivo, rotina e cotidiano de cada indivíduo, fazendo com que o tratamento seja tranquilo e de fácil adaptação. A cada avaliação, uma conquista rumo ao objetivo.",
    profile: site.googleProfile,
  },
  {
    name: "Keren Parahiba",
    text: "Indico demais a minha nutricionista maravilhosa! Só me arrependo de não ter começado antes, mas estou muito feliz com meus resultados diários. Ela me ajuda e está sempre me incentivando, e a cada retorno fico mais realizada com cada pequena conquista! E o melhor é que a consulta com a nutri Lenara vai muito além de só alimentação. É uma melhora em todos os aspectos possíveis.",
    profile: site.googleProfile,
  },
  {
    name: "Roberto Paloschi",
    text: "Ótima profissional, e entendi muito do que diz. Estou fazendo acompanhamento com a nutri já faz alguns meses. Perdi peso, melhorei exames, melhorei o sono, além de a dieta ser muito simples de seguir.",
    profile: site.googleProfile,
  },
  {
    name: "Patricia Rodrigues da Silva",
    text: "A Lenara é uma ótima profissional, está preocupada em passar uma dieta possível de ser executada dentro da realidade de cada um, visando o principal, que é uma alimentação saudável. Estou conseguindo ótimos resultados e mudando meu estilo de vida com a ajuda, conhecimento e incentivo dela!",
    profile: site.googleProfile,
  },
];

export const locations = [
  {
    city: "Esteio",
    address: "Av. Padre Claret, 196 · Sala 302",
    district: "Centro · Esteio/RS · CEP 93280-260",
    note: "Entrada, banheiro e estacionamento com acessibilidade para cadeira de rodas",
    type: "Presencial · Particular",
  },
] as const;

export const faqs = [
  [
    "Onde acontecem as consultas?",
    "No consultório da Av. Padre Claret, 196, sala 302, no Centro de Esteio/RS. O local tem entrada, banheiro e estacionamento com acessibilidade para cadeira de rodas.",
  ],
  [
    "Quais são os dias e horários?",
    "De segunda a sexta, das 8h30 às 19h, sempre com hora marcada.",
  ],
  [
    "Como faço para agendar?",
    `É só chamar no WhatsApp ${site.phoneDisplay} e escolher o melhor horário para a sua consulta.`,
  ],
  [
    "Como funciona o emagrecimento natural?",
    "Sem fórmulas mágicas: com reeducação alimentar, um plano possível de seguir na sua rotina e acompanhamento a cada retorno, para o resultado vir e se manter.",
  ],
  [
    "Atende quem treina e quer ganhar massa muscular?",
    "Sim. A nutrição esportiva é uma das áreas de atuação, com plano alimentar para hipertrofia, desempenho e recuperação, alinhado aos seus treinos.",
  ],
  [
    "O atendimento é por convênio?",
    "Não. O atendimento é particular, com hora marcada. No consultório, você pode pagar com cartão de crédito, de débito ou por aproximação.",
  ],
] as const;

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Lenara! Gostaria de mais informações para agendar uma consulta.")}`;
