// Conteúdo do /portfolio, a página para recrutador.
// Fonte principal: o currículo publicado (public/Igor_de_Castro_Resume_pt-BR_2026.pdf).
// Projetos, capas e vídeos: site da Kyber (ecossistema-kyber/kyber-tech/components/content.jsx);
// as capas foram reduzidas de ecossistema-kyber/vps/midias/portfolio-v2/capas para public/portfolio/projects.
// Travas de honestidade: o trabalho atual aparece como "Minsait · Grupo Indra", sem nome de projeto nem de cliente
// de lá; conceitos sempre rotulados como conceito; André Mei é "Site de atleta" (feito para um familiar).
// Sites de marca (sites-de-marca/<marca>): releitura de marca real, sempre "Conceito não oficial"; capa tirada do
// site no ar e vídeo servido pelo próprio projeto na Cloudflare (sites-de-marca/LEIA-ME.md, "Fechamento").

// Domínio principal na Vercel: o endereço sem www redireciona (308) para este.
export const SITE_URL = "https://www.igordecastro.com.br";
const VIDEO = "https://media.somoskyber.com.br/portfolio/";

export const profile = {
  name: "Igor de Castro",
  role: "Desenvolvedor Full Stack Pleno",
  focus: "Java · Spring Boot · Angular · React",
  location: "Goiânia, GO · híbrido ou remoto",
  photo: "/portfolio/igor.webp",
  email: "igorpcferreira@gmail.com",
  summary:
    "Mais de quatro anos em tecnologia e desenvolvimento de software desde 2022. Hoje na Minsait, do Grupo Indra, em sistemas corporativos de grande porte para o setor público, com Java, Spring Boot, Quarkus, Angular e Vue. Fora dela, cofundei a Kyber, estúdio de sites e IA, e mantenho produtos próprios com foco em privacidade, desempenho e testes.",
  resumes: [
    { label: "Currículo (PT)", href: "/Igor_de_Castro_Resume_pt-BR_2026.pdf" },
    { label: "Resume (EN)", href: "/Igor_de_Castro_Resume_EN_2026.pdf" },
  ],
};

export const links = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/igor-cferreira" },
  { id: "github", label: "GitHub", href: "https://github.com/Igorpcferreira" },
  { id: "email", label: "E-mail", href: `mailto:${profile.email}` },
] as const;

// Números contados a partir do currículo e da lista de projetos abaixo (works + Compressify e QR Code Studio).
// "Sistemas do setor público": mais de cinco na Minsait, contados sem citar nome (informado pelo Igor em 09/12/2026).
export const facts = [
  { value: "+4", label: "anos em tecnologia" },
  { value: "13", label: "projetos no ar" },
  { value: "+5", label: "sistemas do setor público" },
];

export interface Role {
  title: string;
  period: string;
}
export interface Job {
  company: string;
  detail: string;
  roles: Role[];
  points: string[];
  stack: string[];
}

export const experience: Job[] = [
  {
    company: "Minsait · Grupo Indra",
    detail: "Goiânia, GO · híbrido · fábrica de software",
    roles: [{ title: "Desenvolvedor Full Stack Pleno", period: "mar 2025 – atual" }],
    points: [
      "Sistemas corporativos de grande porte para o setor público, nas áreas de saúde, trânsito e defesa.",
      "APIs, regras de negócio, validações e integrações com Java, Spring Boot e Quarkus; interfaces em Angular, Vue e TypeScript.",
      "Migração de frontend legado para Angular 21 e de backend para Java 25 e Spring Boot 4, sem perder as regras existentes.",
      "Consultas SQL em PostgreSQL e Oracle, análise estática com SonarQube e rotina ágil com QA, arquitetura e DBA.",
    ],
    stack: ["Java 11/21/25", "Spring Boot 4", "Quarkus", "Angular 21", "Vue", "Oracle", "PostgreSQL", "SonarQube"],
  },
  {
    company: "DocNix",
    detail: "Goiânia, GO · híbrido · plataforma de gestão da qualidade",
    roles: [
      { title: "Desenvolvedor Full Stack Júnior", period: "abr 2024 – mar 2025" },
      { title: "Desenvolvedor Full Stack Trainee", period: "jun 2023 – abr 2024" },
      { title: "Desenvolvedor Full Stack Estagiário", period: "ago 2022 – jun 2023" },
    ],
    points: [
      "Evolução de uma plataforma de gestão integrada da qualidade usada por clientes reais.",
      "APIs, processamento de dados, comunicação entre módulos e componentes reutilizáveis em AngularJS e Angular 17.",
      "Consultas em PostgreSQL, Oracle e MySQL, e correção de incidentes de clientes em homologação e produção.",
    ],
    stack: ["Java", "Spring Boot", "AngularJS", "Angular 17", "PostgreSQL", "Docker"],
  },
  {
    company: "Kyber",
    detail: "Estúdio de sites, automação e IA · somoskyber.com.br",
    roles: [{ title: "Cofundador e Desenvolvedor Full Stack", period: "2026 – atual" }],
    points: [
      "Da conversa com o cliente à publicação: escopo, desenvolvimento, entrega e relacionamento.",
      "Sites para clínicas, associações, comércio e profissionais liberais, com automação e IA aplicada.",
    ],
    stack: ["Next.js", "React", "Astro", "WordPress", "Automação", "IA aplicada"],
  },
  {
    company: "Fundação Jaime Câmara",
    detail: "Goiânia, GO · presencial",
    roles: [{ title: "Suporte Técnico", period: "abr 2022 – jul 2022" }],
    points: ["Instalação e configuração de sistemas, manutenção preventiva e diagnóstico de hardware e software."],
    stack: [],
  },
];

export const skills = [
  { group: "Backend", items: ["Java 11/21/25", "Spring Boot 2/3/4", "Quarkus", "APIs REST", "JPA/Hibernate", "Maven", "Node.js", "NestJS"] },
  { group: "Frontend", items: ["Angular 17/21", "AngularJS", "React 19", "Next.js 16", "Vue", "TypeScript", "Tailwind CSS"] },
  { group: "Dados e infra", items: ["PostgreSQL", "Oracle", "SQL Server", "Redis", "Docker", "Flyway", "Git", "Jenkins"] },
  { group: "Qualidade", items: ["SonarQube", "JUnit", "Vitest", "Playwright", "Clean Architecture", "DDD", "Scrum"] },
];

export interface Product {
  name: string;
  tagline: string;
  text: string;
  metrics: string[];
  stack: string[];
  href: string;
  linkLabel: string;
  repo: string;
  image?: string;
  video?: string;
}

// Código aberto: repositórios públicos no GitHub, apps gratuitos. Mostram engenharia (testes, desempenho, arquitetura).
export const products: Product[] = [
  {
    name: "Compressify",
    tagline: "Compressão de imagens 100% no navegador",
    text: "Comprime e converte JPG, PNG, WebP e AVIF em lote, offline, com Web Workers e WebAssembly. Nenhum arquivo sai do aparelho.",
    metrics: ["504 testes (389 unit./integração + 115 E2E)", "Lighthouse 95 / 100 / 100 / 100", "11,4 MB → 1,6 MB num lote medido"],
    stack: ["Next.js 16", "React 19", "TypeScript", "WebAssembly", "Playwright"],
    href: "https://compressify-free.vercel.app",
    linkLabel: "Abrir o app",
    repo: "https://github.com/Igorpcferreira/compressify",
    image: "/portfolio/projects/compressify.webp",
    video: `${VIDEO}compressify/compressify-v2.mp4`,
  },
  {
    name: "QR Code Studio",
    tagline: "QR Code vetorial com verificação automática",
    text: "Nove tipos de conteúdo, Pix BR Code, exportação SVG, PDF e PNG e geração em lote por CSV. Cada QR é decodificado antes de exportar.",
    metrics: ["455 testes (369 unit./integração + 86 E2E)", "Lighthouse 100 em acessibilidade, práticas e SEO"],
    stack: ["Next.js 16", "TypeScript strict", "pdf-lib", "jsQR", "Vitest"],
    href: "https://qr-code-studio-free.vercel.app",
    linkLabel: "Abrir o app",
    repo: "https://github.com/Igorpcferreira/qr-code-studio",
    image: "/portfolio/projects/qr-code-studio.webp",
    video: `${VIDEO}qr-code-studio/qr-code-studio-v2.mp4`,
  },
  {
    name: "FitJourneyAI",
    tagline: "TCC · assistente de treino com IA no Telegram",
    text: "Chatbot com onboarding, registro de peso e medidas, gráficos de progresso e treinos gerados por IA, inclusive a partir de áudio (Whisper).",
    metrics: ["Clean Architecture e Strategy Pattern", "Orquestração com n8n"],
    stack: ["Java", "Spring Boot", "PostgreSQL", "Redis", "OpenAI", "Docker"],
    href: "https://github.com/Igorpcferreira/fitjourneyai",
    linkLabel: "Ver no GitHub",
    repo: "",
  },
];

export type WorkKind = "Cliente" | "Marca própria" | "Site de atleta" | "Conceito" | "Conceito não oficial";
export interface Work {
  slug: string;
  name: string;
  kind: WorkKind;
  area: string;
  text: string;
  href: string;
  video: string;
}

// O terceiro argumento é a versão do vídeo na mídia da Kyber ("v2") ou o endereço completo de um vídeo que mora em
// outro lugar (sites de marca servem o próprio vídeo).
const work = (slug: string, data: Omit<Work, "slug" | "video">, version = "v2"): Work => ({
  slug,
  video: version.startsWith("https://") ? version : `${VIDEO}${slug}/${slug}-${version}.mp4`,
  ...data,
});

// Sites que o Igor desenvolveu, na Kyber e por conta própria, com gravação de tela.
// Jordanna Santos e Infinita Saúde ficam de fora: não foram feitos por ele (mesma regra do mosaico da página inicial).
export const works: Work[] = [
  work("dr-joao-pedro", { name: "Dr. João Pedro Netto", kind: "Cliente", area: "Odontologia", href: "https://drjoaopedronettoendo.com", text: "Site e uma ferramenta que monta no celular o post de cada caso clínico, sem a radiografia sair do aparelho." }),
  work("abea-go", { name: "ABEA-GO", kind: "Cliente", area: "Associação", href: "https://abeago.com.br", text: "WordPress com tema e plugin próprios, painel de notícias para a equipe e assistente de IA com as informações do site." }),
  work("manus-barbearia", { name: "Manu’s Barbearia", kind: "Cliente", area: "Barbearia", href: "https://manusbarbearia.com.br", text: "Serviços, planos de assinatura lado a lado e agendamento direto no Booksy." }),
  work("construtora-premium", { name: "Construtora Premium", kind: "Cliente", area: "Construtora", href: "https://premiumconstrutora.com.br", text: "Site institucional com obras, serviços e órgãos públicos atendidos em Goiás e no DF." }),
  work("gabriela-camargo", { name: "Gabriela Camargo", kind: "Cliente", area: "Fotografia", href: "https://gabrielacamargofoto.com.br", text: "Portfólio com galeria ampliável, formatos de ensaio e agendamento pelo WhatsApp." }, "v3"),
  work("kounting-streetwear", { name: "Kounting Streetwear", kind: "Marca própria", area: "Moda", href: "https://www.kountingstreetwear.com.br", text: "Vitrine em Next.js com catálogo, guia de medidas e pedido montado direto no WhatsApp." }),
  work("andre-mei", { name: "André Mei", kind: "Site de atleta", area: "Esporte", href: "https://www.andremei.com.br", text: "Água em WebGL que responde ao toque, galeria de surf e vídeos do YouTube entrando sozinhos." }),
  work("guarana-antarctica", { name: "Guaraná Antarctica", kind: "Conceito não oficial", area: "Bebida", href: "https://guarana-conceito.pages.dev", text: "Releitura da marca em camadas: a lata atravessa o título, a fruta abre no scroll e a história desde 1669 corre na horizontal." }, "https://guarana-conceito.pages.dev/midia/rolagem.mp4"),
  work("havan", { name: "Havan", kind: "Conceito não oficial", area: "Varejo", href: "https://havan-conceito.pages.dev", text: "Releitura da marca em camadas: a câmera recua da tocha até a Estátua na frente do título e entra no Museu Havan, fotos oficiais contam a história desde a loja de 45 m² e o Brasil é pintado de azul estado por estado." }, "https://havan-conceito.pages.dev/midia/rolagem.mp4?v=20261212"),
  work("adidas", { name: "adidas", kind: "Conceito não oficial", area: "Moda e esporte", href: "https://adidas-conceito.pages.dev", text: "Catálogo de tênis para brincar: o Samba se monta peça por peça, uma torre gira com as linhas da loja, você pinta o seu modelo e ele sai numa caixa 3D com seu nome." }, "https://adidas-conceito.pages.dev/midia/rolagem.mp4?v=20261212b"),
  work("riachuelo", { name: "Riachuelo", kind: "Conceito não oficial", area: "Moda", href: "https://riachuelo-conceito.pages.dev", text: "Provador de camisetas oversize: uma arara 3D com as estampas da loja, a fábrica desenhada do fio ao silk, as peças na rua e a história numa fita métrica." }, "https://riachuelo-conceito.pages.dev/midia/rolagem.mp4?v=20261214"),
  work("vila-nova", { name: "Vila Nova F.C.", kind: "Conceito não oficial", area: "Futebol", href: "https://vila-nova-conceito.pages.dev", text: "O estádio OBA em 3D no navegador: o torcedor escolhe o setor e o degrau, senta, olha o campo do lugar dele e sai com o ingresso desenhado." }, "https://vila-nova-conceito.pages.dev/midia/rolagem.mp4?v=20261215"),
  work("rico", { name: "Rico", kind: "Conceito não oficial", area: "Finanças", href: "https://rico-conceito.pages.dev", text: "Um único cartão em 3D atravessa a página: corre na linha do logo, que se dobra e escreve o 6 e o 0, vira celular e termina como o botão de abrir a conta." }, "https://rico-conceito.pages.dev/midia/rolagem.mp4?v=20261216"),
  work("bruma", { name: "BRUMA", kind: "Conceito", area: "3D em tempo real", href: "https://bruma-portfolio.vercel.app", text: "Marca fictícia de gin numa cena Three.js renderizada no navegador, guiada pelo scroll." }),
  work("aura", { name: "Aura", kind: "Conceito", area: "Joalheria", href: "https://aura-joalheria-portfolio.vercel.app/", text: "Configurador 3D de anel com pedras e metais, em React e Three.js." }),
  work("casa-umbra", { name: "Casa Umbra", kind: "Conceito", area: "Arquitetura", href: "https://casa-umbra-portfolio.vercel.app", text: "Motor de scroll próprio em JavaScript puro, com oito cenas guiadas por uma linha de luz." }),
  work("lume", { name: "Lume", kind: "Conceito", area: "Beleza", href: "https://lume-portfolio.vercel.app", text: "Narrativa editorial em seis capítulos com seletor interativo de tons." }),
];

export const education = {
  school: "PUC Goiás",
  course: "Bacharelado em Ciência da Computação",
  period: "2021 – 2026",
  points: [
    "TCC: FitJourneyAI, assistente de acompanhamento físico com IA no Telegram.",
    "Tutor acadêmico de programação e lógica em 2021/2.",
    "Olimpíada Brasileira de Informática e Maratona SBC de Programação.",
  ],
};

export const courses = [
  "REST APIs com Spring Boot 3, Java e Docker na AWS (2024)",
  "Domain Driven Design: modelagem tática e patterns (2023)",
  "Autenticação e Keycloak (2023)",
  "Docker Swarm e Kubernetes (2023)",
  "TDD e Java com JUnit (2022)",
  "LGPD e ISO 9001 aplicadas à qualidade (2024)",
];

export const languages = [
  { name: "Português", level: "nativo" },
  { name: "Inglês", level: "avançado (C1)" },
];
