// Conteúdo do /portfolio: a página para cliente (serviços e projetos) e para recrutador (experiência e currículo).
// Inglês: data/portfolio.en.ts (mesmo conteúdo, traduzido) e data/textos.ts (interface). Mudou um texto aqui, mude lá.
// O currículo em PDF sai de reference/curriculo/gerar.py: mudou a experiência aqui, mude lá também.
// Projetos, capas e vídeos: site da Kyber (ecossistema-kyber/kyber-tech/components/content.jsx);
// as capas foram reduzidas de ecossistema-kyber/vps/midias/portfolio-v2/capas para public/portfolio/projects.
// Versão de tecnologia só na lista de competências: em sistema, emprego e projeto vai só o nome (Igor, 17/12/2026).
// Travas de honestidade: dos sistemas da Minsait entram só os que estão no currículo publicado, mais SCMS e SINAVISA
// (pedido do Igor em 17/12/2026), descritos pelo que fazem, sem tela, dado nem endereço interno. O sistema de defesa
// aparece sem nome de projeto nem de cliente. Conceitos sempre rotulados como conceito; André Mei é "Site de atleta" (feito para um familiar).
// Sites de marca (sites-de-marca/<marca>): releitura de marca real, sempre "Conceito não oficial"; capa tirada do
// site no ar e vídeo servido pelo próprio projeto na Cloudflare (sites-de-marca/LEIA-ME.md, "Fechamento").

// Domínio principal: o endereço sem www redireciona (308) para este.
export const SITE_URL = "https://www.igordecastro.com.br";

// WhatsApp confirmado por Igor: com o nono dígito. É o mesmo da página inicial e do vCard.
export const WHATSAPP = "5562983008852";
export const waLink = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const VIDEO = "https://midia.igordecastro.com.br/portfolio/";

export const profile = {
  name: "Igor de Castro",
  role: "Desenvolvedor Full Stack Pleno",
  focus: "Java · Spring Boot · Angular · React",
  location: "Goiânia, GO · híbrido ou remoto",
  photo: "/portfolio/igor.webp",
  kyber: "https://somoskyber.com.br/?utm_source=igordecastro&utm_medium=portfolio",
  email: "igorpcferreira@gmail.com",
  summary:
    "Cofundei a Kyber: sites sob medida e automações com IA. Na Minsait, do Grupo Indra, desenvolvo sistemas de grande porte para o setor público, com Java, Spring Boot, Quarkus, Angular e Vue.",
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
    roles: [{ title: "Desenvolvedor Full Stack Pleno", period: "desde mar 2025" }],
    points: [
      "Sistemas corporativos de grande porte para o setor público, nas áreas de saúde, trânsito e defesa.",
      "APIs, regras de negócio, validações e integrações com Java, Spring Boot e Quarkus; interfaces em Angular, Vue e TypeScript.",
      "Migração de telas e servidores legados para versões atuais de Angular, Java e Spring Boot, sem perder as regras existentes.",
      "Consultas SQL em PostgreSQL e Oracle, análise estática com SonarQube e rotina ágil com QA, arquitetura e DBA.",
    ],
    stack: ["Java", "Spring Boot", "Quarkus", "Angular", "Vue", "Oracle", "PostgreSQL", "SonarQube"],
  },
  {
    company: "DocNix",
    detail: "Goiânia, GO · híbrido · plataforma de gestão da qualidade",
    roles: [
      { title: "Desenvolvedor Full Stack Júnior", period: "abr 2024 a mar 2025" },
      { title: "Desenvolvedor Full Stack Trainee", period: "jun 2023 a abr 2024" },
      { title: "Desenvolvedor Full Stack Estagiário", period: "ago 2022 a jun 2023" },
    ],
    points: [
      "Evolução de uma plataforma de gestão integrada da qualidade usada por clientes reais.",
      "APIs, processamento de dados, comunicação entre módulos e componentes reutilizáveis em AngularJS e Angular.",
      "Consultas em PostgreSQL, Oracle e MySQL, e correção de incidentes de clientes em homologação e produção.",
    ],
    stack: ["Java", "Spring Boot", "AngularJS", "Angular", "PostgreSQL", "Docker"],
  },
  {
    company: "Kyber",
    detail: "Estúdio de sites, automação e IA · somoskyber.com.br",
    roles: [{ title: "Cofundador e Desenvolvedor Full Stack", period: "desde 2026" }],
    points: [
      "Da conversa com o cliente à publicação: escopo, desenvolvimento, entrega e relacionamento.",
      "Sites para clínicas, associações, comércio e profissionais liberais, com automação e IA aplicada.",
    ],
    stack: ["Next.js", "React", "Astro", "WordPress", "Automação", "IA aplicada"],
  },
  {
    company: "Fundação Jaime Câmara",
    detail: "Goiânia, GO · presencial",
    roles: [{ title: "Suporte Técnico", period: "abr 2022 a jul 2022" }],
    points: ["Instalação e configuração de sistemas, manutenção preventiva e diagnóstico de hardware e software."],
    stack: [],
  },
];

// Sistemas em que o Igor atuou na Minsait, do mais recente para o mais antigo. Nome, função, período e stack: currículo
// publicado; SCMS e SINAVISA: repositórios e commits dele (conferidos em 17/12/2026).
export interface System {
  name: string;
  what: string;
  area: string;
  stack: string;
  period: string;
}
export const systems: System[] = [
  { name: "SCMS", what: "Controle de mandados de segurança da saúde: da ação judicial ao pedido, ao estoque e à dispensação do medicamento. Evoluo a versão nova e a antiga em paralelo.", area: "Saúde · Goiás", stack: "Angular, Java, Spring Boot, JSF", period: "desde out 2026" },
  { name: "SINAVISA", what: "Vigilância sanitária: requerimentos, inspeções, análise de projeto arquitetônico, multas e os relatórios da fiscalização.", area: "Saúde · Goiás", stack: "Java, Spring Boot, JSF, PostgreSQL", period: "desde out 2026" },
  { name: "Sistema de defesa", what: "Modernização de um sistema corporativo de grande porte: telas e servidor legados levados para uma arquitetura atual, sem perder regra de negócio.", area: "Defesa", stack: "Angular, Java, Spring Boot, Oracle", period: "2025 a 2026" },
  { name: "SRIE", what: "Imunológicos para pessoas com situações especiais.", area: "Saúde · Goiás", stack: "Java, Spring Boot, AngularJS, PostgreSQL", period: "dez 2025 a fev 2026" },
  { name: "SIDOAR", what: "Doação de órgãos e avaliação de receptores.", area: "Saúde · Goiás", stack: "Java, Spring Boot, AngularJS, PostgreSQL", period: "abr a set 2025" },
  { name: "BATEU", what: "Registro de sinistros de trânsito, nas versões do cidadão e do policial.", area: "Trânsito · Paraná", stack: "Java, Quarkus, Vue, PostgreSQL", period: "mai a jun 2025" },
  { name: "SISESG", what: "Sistema da Escola de Saúde.", area: "Saúde · Goiás", stack: "Java, Spring Boot, AngularJS, PostgreSQL", period: "mar a abr 2025" },
];

export const skills = [
  { group: "Backend", items: ["Java 11/17/21/25", "Spring Boot 2/3/4", "Quarkus", "APIs REST", "JPA/Hibernate", "Maven", "Node.js", "NestJS"] },
  { group: "Frontend", items: ["Angular 16/17/21", "AngularJS", "React 19", "Next.js 16", "Vue", "TypeScript", "Tailwind CSS"] },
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
  tests?: number;
}

// Código aberto: repositórios públicos no GitHub, apps gratuitos. Mostram engenharia (testes, desempenho, arquitetura).
export const products: Product[] = [
  {
    name: "Compressify",
    tagline: "Compressão de imagens 100% no navegador",
    text: "Comprime e converte JPG, PNG, WebP e AVIF em lote, offline, com Web Workers e WebAssembly. Nenhum arquivo sai do aparelho.",
    metrics: ["504 testes (389 unit./integração + 115 E2E)", "Lighthouse 95 / 100 / 100 / 100", "11,4 MB → 1,6 MB num lote medido"],
    stack: ["Next.js", "React", "TypeScript", "WebAssembly", "Playwright"],
    href: "https://compressify-free.vercel.app",
    linkLabel: "Abrir o app",
    repo: "https://github.com/Igorpcferreira/compressify",
    image: "/portfolio/projects/compressify.webp?v=20261217",
    tests: 504,
    video: `${VIDEO}compressify/compressify-v3.mp4`,
  },
  {
    name: "QR Code Studio",
    tagline: "QR Code vetorial com verificação automática",
    text: "Nove tipos de conteúdo, Pix BR Code, exportação SVG, PDF e PNG e geração em lote por CSV. Cada QR é decodificado antes de exportar.",
    metrics: ["455 testes (369 unit./integração + 86 E2E)", "Lighthouse 100 em acessibilidade, práticas e SEO"],
    stack: ["Next.js", "TypeScript", "pdf-lib", "jsQR", "Vitest"],
    href: "https://qr-code-studio-free.vercel.app",
    linkLabel: "Abrir o app",
    repo: "https://github.com/Igorpcferreira/qr-code-studio",
    image: "/portfolio/projects/qr-code-studio.webp?v=20261217",
    tests: 455,
    video: `${VIDEO}qr-code-studio/qr-code-studio-v3.mp4`,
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
  /** Filme vertical opcional, aberto antes da demonstração horizontal. */
  film?: string;
  /** Trecho curto e sem som (6 s, até 370 KB) que toca dentro da página. */
  clip?: string;
}

// O terceiro argumento é a versão do vídeo na nossa mídia, no R2 ("v2") ou o endereço completo de um vídeo que mora em
// outro lugar (sites de marca servem o próprio vídeo).
const work = (slug: string, data: Omit<Work, "slug" | "video">, version = "v2"): Work => ({
  slug,
  video: version.startsWith("https://") ? version : `${VIDEO}${slug}/${slug}-${version}.mp4`,
  ...data,
});

// Capa que mudou ganha nome novo: a imagem fica guardada 7 dias no navegador de quem já visitou.
const CAPAS: Record<string, string> = { "manus-barbearia": "manus-barbearia-v3" };
export const capaDe = (slug: string) => `/portfolio/projects/${CAPAS[slug] ?? slug}.webp`;

// Sites que o Igor desenvolveu, na Kyber e por conta própria, com gravação de tela.
// Jordanna Santos, Infinita Saúde e Construtora Premium ficam de fora: não foram feitos por ele. Casa Umbra (17/12/2026), BRUMA (21/12/2026), Aura e Lume (02/01/2027) saíram a pedido do Igor.
export const works: Work[] = [
  work("dr-joao-pedro", { name: "Dr. João Pedro Netto", kind: "Cliente", area: "Odontologia", href: "https://drjoaopedronettoendo.com", text: "Site e uma ferramenta que monta no celular o post de cada caso clínico, sem a radiografia sair do aparelho." }),
  work("abea-go", { name: "ABEA-GO", kind: "Cliente", area: "Associação", href: "https://abeago.com.br", text: "WordPress com tema e plugin próprios, painel de notícias para a equipe e assistente de IA com as informações do site." }),
  work("manus-barbearia", { clip: "/portfolio/clipes/manus-barbearia-hero.mp4", name: "Manu’s Barbearia", kind: "Cliente", area: "Barbearia", href: "https://manusbarbearia.com.br", text: "Catálogo de cortes, uma conta que mostra o plano mais barato e agendamento direto no Booksy." }, "v3"),
  work("gabriela-camargo", { name: "Gabriela Camargo", kind: "Cliente", area: "Fotografia", href: "https://gabrielacamargofoto.com.br", text: "Portfólio com galeria ampliável, formatos de ensaio e agendamento pelo WhatsApp." }, "v3"),
  work("kounting-streetwear", { name: "Kounting Streetwear", kind: "Marca própria", area: "Moda", href: "https://www.kountingstreetwear.com.br", text: "Vitrine em Next.js com catálogo, guia de medidas e pedido montado direto no WhatsApp." }),
  work("andre-mei", { name: "André Mei", kind: "Site de atleta", area: "Esporte", href: "https://www.andremei.com.br", text: "Água em WebGL que responde ao toque, galeria de surf e vídeos do YouTube entrando sozinhos." }),
  work("guarana-antarctica", { clip: "/portfolio/clipes/guarana-antarctica.mp4", name: "Guaraná Antarctica", kind: "Conceito não oficial", area: "Bebida", href: "https://guarana-conceito.pages.dev", text: "Releitura da marca em camadas: a lata atravessa o título, a fruta abre no scroll e a história desde 1669 corre na horizontal." }, "https://guarana-conceito.pages.dev/midia/rolagem.mp4"),
  work("havan", { name: "Havan", kind: "Conceito não oficial", area: "Varejo", href: "https://havan-conceito.pages.dev", text: "Releitura da marca em camadas: a câmera recua da tocha até a Estátua na frente do título e entra no Museu Havan, fotos oficiais contam a história desde a loja de 45 m² e o Brasil é pintado de azul estado por estado." }, "https://havan-conceito.pages.dev/midia/rolagem.mp4?v=20261212"),
  work("adidas", { clip: "/portfolio/clipes/adidas.mp4", name: "adidas", kind: "Conceito não oficial", area: "Moda e esporte", href: "https://adidas-conceito.pages.dev", text: "Catálogo de tênis para brincar: o Samba se monta peça por peça, uma torre gira com as linhas da loja, você pinta o seu modelo e ele sai numa caixa 3D com seu nome." }, "https://adidas-conceito.pages.dev/midia/rolagem.mp4?v=20261212b"),
  work("riachuelo", { clip: "/portfolio/clipes/riachuelo.mp4", name: "Riachuelo", kind: "Conceito não oficial", area: "Moda", href: "https://riachuelo-conceito.pages.dev", text: "Provador de camisetas oversize: uma arara 3D com as estampas da loja, a fábrica desenhada do fio ao silk, as peças na rua e a história numa fita métrica." }, "https://riachuelo-conceito.pages.dev/midia/rolagem.mp4?v=20261214"),
  work("vila-nova", { clip: "/portfolio/clipes/vila-nova.mp4", name: "Vila Nova F.C.", kind: "Conceito não oficial", area: "Futebol", href: "https://vila-nova-conceito.pages.dev", text: "O estádio OBA em 3D no navegador: o torcedor escolhe o setor e o degrau, senta, olha o campo do lugar dele e sai com o ingresso desenhado." }, "https://vila-nova-conceito.pages.dev/midia/rolagem.mp4?v=20261215"),
  work("rico", { clip: "/portfolio/clipes/rico.mp4", name: "Rico", kind: "Conceito não oficial", area: "Finanças", href: "https://rico-conceito.pages.dev", text: "Um único cartão em 3D atravessa a página: corre na linha do logo, que se dobra e escreve o 6 e o 0, vira celular e termina como o botão de abrir a conta." }, "https://rico-conceito.pages.dev/midia/rolagem.mp4?v=20261216"),
  work("cinemark", { film: VIDEO + "cinemark/cinemark-filme-v1.mp4", clip: "/portfolio/clipes/cinemark.mp4", name: "Cinemark", kind: "Conceito não oficial", area: "Cinema", href: "https://cinemark-conceito.pages.dev", text: "A sala de cinema em 3D é o mapa de lugares: você escolhe a poltrona, reclina, senta e vê o trailer passando na tela dali, compara com outro lugar e sai com o ingresso." }, "https://cinemark-conceito.pages.dev/midia/rolagem.mp4?v=20261218"),
  work("fresta", { clip: "/portfolio/clipes/fresta.mp4", name: "Fresta", kind: "Conceito", area: "Estética", href: "https://fresta-conceito.pages.dev", text: "Clínica fictícia em 3D: você entra na sala, ajusta a luz, a manta e a porta, e sai com a mensagem do WhatsApp escrita. Plantas e objetos feitos com IA." }, "https://fresta-conceito.pages.dev/midia/rolagem.mp4?v=20261221"),
  work("monster", { clip: "/portfolio/clipes/monster.mp4", name: "Monster Energy", kind: "Conceito não oficial", area: "Bebida", href: "https://monster-conceito.pages.dev", text: "Três garras rasgam a tela e a lata assume: mergulha numa onda verde, troca de sabor no toque e termina no gelo. Cenários feitos com IA." }, "v1"),
  work("nvidia", { clip: "/portfolio/clipes/nvidia.mp4", name: "NVIDIA", kind: "Conceito não oficial", area: "Tecnologia", href: "https://nvidia-conceitos.pages.dev", text: "A RTX 5090 em 3D desce a página inteira: mergulha num líquido verde, vira seis, se abre em peças e encaixa na placa-mãe, quando o site liga. Cenários feitos com IA." }, "https://nvidia-conceitos.pages.dev/midia/rolagem.mp4?v=20261230"),
  work("mentos", { clip: "/portfolio/clipes/mentos.mp4", name: "Mentos", kind: "Conceito não oficial", area: "Doces", href: "https://mentos-conceito.pages.dev", text: "O botão de atualizar é uma bala: você aperta, a espuma sobe e a página volta em outro sabor. O rolo abre em 3D, a bala parte ao meio e um trem conta a história. Cenários feitos com IA." }, "https://mentos-conceito.pages.dev/midia/rolagem.mp4?v=20270101"),
  work("red-bull", { clip: "/portfolio/clipes/red-bull.mp4", name: "Red Bull", kind: "Conceito não oficial", area: "Bebida", href: "https://red-bull-conceito.pages.dev", text: "Rolar é cair do espaço: a lata despenca 100 km, e quando você para, as asas abrem. No chão, a câmera mergulha dentro da lata e sai numa loja com 16 sabores. Cenários feitos com IA." }, "https://red-bull-conceito.pages.dev/midia/rolagem.mp4?v=20270102"),
  work("casa-vesper", { clip: "/portfolio/clipes/casa-vesper-v2.mp4", name: "Casa Vésper", kind: "Conceito", area: "Imobiliário", href: "https://casa-vesper-conceito.pages.dev", text: "Uma casa fictícia para visitar andando: cada gesto leva ao próximo ambiente, você para e olha em volta, abre a maquete, vê a planta e entra pelo cômodo que escolher." }, "v2"),
];

// Telas da órbita na abertura: só os 5 mais fortes (pedido do Igor, 21/12/2026; com 6 ou mais elas se sobrepõem). Site novo
// só entra no lugar de outro: em 30/12/2026 a Monster tomou o da Fresta, que segue na galeria. A última da lista é a primeira a passar na frente; a rolagem começa pela primeira.
const ORBIT = ["cinemark", "casa-vesper", "vila-nova", "rico", "monster"];
export const orbit = ORBIT.map((slug) => works.find((item) => item.slug === slug)!);

// A vitrine: só os melhores e todos os negócios de verdade. O resto da lista continua em `works`, para as provas dos serviços.
// O valor é a cor média da capa: preenche o lugar da imagem enquanto ela não chega.
export const TONS: Record<string, string> = {
  "dr-joao-pedro": "#131c18",
  "cinemark": "#0f0e09",
  "casa-vesper": "#3b3630",
  "nvidia": "#4c5c33",
  "mentos": "#78c1e0",
  "red-bull": "#526273",
  "abea-go": "#727279",
  "kounting-streetwear": "#120f10",
  "vila-nova": "#272714",
  "manus-barbearia": "#120d09",
  "fresta": "#34282f",
  "gabriela-camargo": "#6c6b68",
  "rico": "#746c6e",
  "guarana-antarctica": "#2c3525",
  "andre-mei": "#384036",
};
export const vitrine = Object.keys(TONS).map((slug) => works.find((item) => item.slug === slug)!);

// Grupos do filtro da galeria.
export const workGroups: { id: string; label: string; kinds: WorkKind[] }[] = [
  { id: "reais", label: "Negócios reais", kinds: ["Cliente", "Marca própria", "Site de atleta"] },
  { id: "conceitos", label: "Conceitos", kinds: ["Conceito não oficial", "Conceito"] },
];

export const tests = products.reduce((sum, item) => sum + (item.tests ?? 0), 0);

// Os números da página, num lugar só. PROJETOS é a conta do Igor (27/12/2026); os outros saem dos dados.
export const numeros = {
  projetos: 50,
  anos: ["2022", "2023", "2024", "2025", "2026"],
  sistemas: systems.map((s) => s.name),
};

// Serviços, sem preço: todo pedido vira orçamento no WhatsApp. `example` aponta um trabalho que já existe.
export interface Service {
  id: string;
  name: string;
  line: string;
  text: string;
  items: string[];
  ask: string;
  example: { slug: string; image?: string; note: string };
}
export const services: Service[] = [
  {
    id: "landing",
    name: "Landing page",
    line: "Uma página, um objetivo",
    text: "Para anúncio, lançamento ou campanha. A oferta, as provas e o botão de contato numa página só, sem menu para se perder.",
    items: ["Texto e ordem pensados para a ação", "Abre rápido no celular", "Botão direto para o WhatsApp ou formulário", "Pronta para medir o anúncio"],
    ask: "uma landing page",
    example: { slug: "guarana-antarctica", note: "releitura não oficial, em camadas" },
  },
  {
    id: "institucional",
    name: "Site institucional",
    line: "A casa da sua empresa na internet",
    text: "Quem você é, o que faz e por que confiar, num endereço seu. Para quem procura a sua marca antes de chamar.",
    items: ["Páginas sob medida, sem modelo pronto", "Preparado para o Google", "Domínio no seu nome", "Painel para a equipe publicar, se precisar"],
    ask: "um site institucional",
    example: { slug: "abea-go", note: "cliente, associação de engenheiros de alimentos" },
  },
  {
    id: "loja",
    name: "Loja virtual",
    line: "Seu produto à venda o dia todo",
    text: "Do catálogo com pedido no WhatsApp à loja completa, com pagamento, estoque e entrega. Você começa do tamanho certo.",
    items: ["Pix e cartão", "Painel de pedidos", "Estoque, variações e frete", "Guia de medidas, filtros e busca"],
    ask: "uma loja virtual",
    example: { slug: "kounting-streetwear", note: "minha marca, com pedido no WhatsApp" },
  },
  {
    id: "sistema",
    name: "Sistema web e SaaS",
    line: "O software que a sua operação pede",
    text: "Login, área do cliente, painel de gestão, relatórios e integrações. É o que eu faço todo dia em sistemas de grande porte.",
    items: ["Acesso por perfil de usuário", "Banco de dados na nuvem", "Integração com o que você já usa", "Testes automatizados"],
    ask: "um sistema web",
    example: { slug: "compressify", note: "produto meu, aberto e gratuito" },
  },
  {
    id: "ia",
    name: "IA e automação",
    line: "Menos trabalho repetido na equipe",
    text: "Um assistente que responde com as informações que você aprovou, e rotinas que hoje alguém faz na mão rodando sozinhas.",
    items: ["Assistente no site ou no WhatsApp", "Chama uma pessoa quando foge do combinado", "Planilhas, cadastros e avisos automáticos", "Consultoria para saber por onde começar"],
    ask: "um projeto de IA ou automação",
    example: { slug: "abea-go", image: "abea-go-assistente", note: "cliente, assistente com IA dentro do site" },
  },
];

export const steps = [
  { title: "Conversa", text: "Você me conta o que precisa pelo WhatsApp. Eu pergunto o que falta e digo o que faz sentido, inclusive se for algo menor." },
  { title: "Proposta", text: "Escopo, prazo e investimento por escrito, para você decidir com calma." },
  { title: "Prévia", text: "Você vê funcionando no seu celular e pede os ajustes antes de ir para o ar." },
  { title: "No ar", text: "Publico no seu domínio e acompanho os primeiros dias de perto." },
];

export const faq = [
  { q: "Quanto custa?", a: "Depende do que você precisa. Me diga o tipo de projeto e o que já tem pronto, e eu devolvo uma proposta por escrito." },
  { q: "Preciso chegar com tudo pronto?", a: "Não. Me conta a ideia e o que quer resolver. Eu te passo uma lista simples e ajudo com os textos." },
  { q: "Quanto tempo leva?", a: "Uma landing page anda bem mais rápido que um sistema. O prazo do seu projeto vai escrito na proposta." },
  { q: "O domínio fica no meu nome?", a: "Sempre. Ele é registrado no seu CPF ou CNPJ e continua seu mesmo se a gente parar de trabalhar junto." },
  { q: "Vou falar com quem?", a: "Comigo, do primeiro contato à publicação." },
  { q: "Atende fora de Goiânia?", a: "Sim. Presencial em Goiânia e região, e remoto para todo o Brasil." },
];

export const education = {
  school: "PUC Goiás",
  course: "Bacharelado em Ciência da Computação",
  period: "2021 a 2026",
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
