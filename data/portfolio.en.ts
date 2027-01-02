// O conteúdo do /en/portfolio: o mesmo do data/portfolio.ts, em inglês, com as mesmas travas de honestidade.
// Mudou um texto lá, mude aqui. Nomes, links, vídeos e números vêm de lá: aqui só entra o que é texto.
import * as pt from "@/data/portfolio";
import type { Job, Product, Service, System, Work } from "@/data/portfolio";

export const profile = {
  ...pt.profile,
  role: "Mid-Level Full Stack Developer",
  location: "Goiânia, Brazil · hybrid or remote",
  summary:
    "I co-founded Kyber: custom websites and AI automations. At Minsait, an Indra Group company, I build large enterprise systems for the public sector with Java, Spring Boot, Quarkus, Angular and Vue.",
  resumes: [
    { label: "Resume (EN)", href: pt.profile.resumes[1].href },
    { label: "Resume (PT)", href: pt.profile.resumes[0].href },
  ],
};

export const experience: Job[] = [
  {
    company: "Minsait · Indra Group",
    detail: "Goiânia, Brazil · hybrid · software factory",
    roles: [{ title: "Mid-Level Full Stack Developer", period: "since Mar 2025" }],
    points: [
      "Large enterprise systems for the public sector, in healthcare, traffic and defense.",
      "APIs, business rules, validations and integrations with Java, Spring Boot and Quarkus; interfaces in Angular, Vue and TypeScript.",
      "Migration of legacy screens and servers to current versions of Angular, Java and Spring Boot, without losing existing rules.",
      "SQL queries in PostgreSQL and Oracle, static analysis with SonarQube and an agile routine with QA, architects and DBAs.",
    ],
    stack: pt.experience[0].stack,
  },
  {
    company: "DocNix",
    detail: "Goiânia, Brazil · hybrid · quality management platform",
    roles: [
      { title: "Junior Full Stack Developer", period: "Apr 2024 to Mar 2025" },
      { title: "Full Stack Developer Trainee", period: "Jun 2023 to Apr 2024" },
      { title: "Full Stack Developer Intern", period: "Aug 2022 to Jun 2023" },
    ],
    points: [
      "Evolution of an integrated quality management platform used by real customers.",
      "APIs, data processing, communication between modules and reusable components in AngularJS and Angular.",
      "Queries in PostgreSQL, Oracle and MySQL, and fixes for customer incidents in staging and production.",
    ],
    stack: pt.experience[1].stack,
  },
  {
    company: "Kyber",
    detail: "Website, automation and AI studio · somoskyber.com.br",
    roles: [{ title: "Co-founder and Full Stack Developer", period: "since 2026" }],
    points: [
      "From the first client conversation to launch: scope, development, delivery and relationship.",
      "Websites for clinics, associations, shops and independent professionals, with automation and applied AI.",
    ],
    stack: ["Next.js", "React", "Astro", "WordPress", "Automation", "Applied AI"],
  },
  {
    company: "Fundação Jaime Câmara",
    detail: "Goiânia, Brazil · on-site",
    roles: [{ title: "Technical Support", period: "Apr 2022 to Jul 2022" }],
    points: ["System installation and configuration, preventive maintenance, and hardware and software diagnostics."],
    stack: [],
  },
];

const sistemas: Record<string, Partial<System>> = {
  SCMS: { what: "Management of healthcare court orders: from the lawsuit to the purchase order, the stock and the dispensing of the medicine. I work on the new and the legacy versions in parallel.", area: "Healthcare · Goiás", period: "since Oct 2026" },
  SINAVISA: { what: "Health surveillance: applications, inspections, architectural project review, fines and inspection reports.", area: "Healthcare · Goiás", period: "since Oct 2026" },
  "Sistema de defesa": { name: "Defense system", what: "Modernization of a large enterprise system: legacy screens and servers moved to a current architecture, without losing business rules.", area: "Defense", period: "2025 to 2026" },
  SRIE: { what: "Immunobiological products for people with special conditions.", area: "Healthcare · Goiás", period: "Dec 2025 to Feb 2026" },
  SIDOAR: { what: "Organ donation and recipient evaluation.", area: "Healthcare · Goiás", period: "Apr to Sep 2025" },
  BATEU: { what: "Traffic accident registry, in its citizen and police versions.", area: "Traffic · Paraná", period: "May to Jun 2025" },
  SISESG: { what: "Health School system.", area: "Healthcare · Goiás", period: "Mar to Apr 2025" },
};

// Faltou traduzir um item novo? O build avisa e o texto sai em português, sem quebrar a página.
const traduz = <T extends object>(item: T, texto: Partial<T> | undefined, nome: string): T => {
  if (!texto) console.warn(`data/portfolio.en.ts: falta traduzir "${nome}"`);
  return { ...item, ...texto };
};
export const systems: System[] = pt.systems.map((s) => traduz(s, sistemas[s.name], s.name));

export const skills = [
  { group: "Backend", items: pt.skills[0].items.map((i) => (i === "APIs REST" ? "REST APIs" : i)) },
  { group: "Frontend", items: pt.skills[1].items },
  { group: "Data and infra", items: pt.skills[2].items },
  { group: "Quality", items: pt.skills[3].items },
];

const produtos: Record<string, Partial<Product>> = {
  Compressify: {
    tagline: "Image compression that runs entirely in the browser",
    text: "Compresses and converts JPG, PNG, WebP and AVIF in batches, offline, with Web Workers and WebAssembly. No file ever leaves the device.",
    metrics: ["504 tests (389 unit/integration + 115 E2E)", "Lighthouse 95 / 100 / 100 / 100", "11.4 MB → 1.6 MB in a measured batch"],
    linkLabel: "Open the app",
  },
  "QR Code Studio": {
    tagline: "Vector QR codes with automatic verification",
    text: "Nine content types, Pix payments, SVG, PDF and PNG export and batch generation from CSV. Each QR code is decoded before export.",
    metrics: ["455 tests (369 unit/integration + 86 E2E)", "Lighthouse 100 for accessibility, best practices and SEO"],
    linkLabel: "Open the app",
  },
  FitJourneyAI: {
    tagline: "Bachelor's thesis · AI workout assistant on Telegram",
    text: "Chatbot with onboarding, weight and body measurement tracking, progress charts and AI-generated workouts, including from audio (Whisper).",
    metrics: ["Clean Architecture and Strategy Pattern", "Orchestration with n8n"],
    linkLabel: "View on GitHub",
  },
};
export const products: Product[] = pt.products.map((p) => traduz(p, produtos[p.name], p.name));

const obras: Record<string, Partial<Work>> = {
  "dr-joao-pedro": { area: "Dentistry", text: "A website and a tool that builds the post for each clinical case on the phone, and the X-ray never leaves the device." },
  "abea-go": { area: "Association", text: "WordPress with a custom theme and plugin, a news dashboard for the team and an AI assistant that answers with the site's information." },
  "manus-barbearia": { area: "Barbershop", text: "A haircut catalog, a calculator that shows the cheapest plan and booking straight on Booksy." },
  "gabriela-camargo": { area: "Photography", text: "Portfolio with an expandable gallery, session formats and booking on WhatsApp." },
  "kounting-streetwear": { area: "Fashion", text: "Next.js storefront with a catalog, a size guide and an order built straight on WhatsApp." },
  "andre-mei": { area: "Sports", text: "WebGL water that reacts to touch, a surf gallery and YouTube videos that come in on their own." },
  "guarana-antarctica": { area: "Beverage", text: "The brand reimagined in layers: the can crosses the title, the fruit opens as you scroll and its history since 1669 runs sideways." },
  havan: { area: "Retail", text: "The brand reimagined in layers: the camera pulls back from the torch to the Statue in front of the title and enters the Havan Museum, official photos tell the story since the 45 m² store, and Brazil is painted blue state by state." },
  adidas: { area: "Fashion and sports", text: "A sneaker catalog to play with: the Samba is assembled piece by piece, a tower spins with the store's lines, you paint your own pair and it leaves in a 3D box with your name." },
  riachuelo: { area: "Fashion", text: "A fitting room for oversized T-shirts: a 3D clothing rack with the store's prints, the factory drawn from thread to silkscreen, the pieces on the street and the history on a measuring tape." },
  "vila-nova": { area: "Football", text: "The OBA stadium in 3D in the browser: fans pick the section and the row, sit down, see the pitch from their own seat and leave with a drawn ticket." },
  cinemark: { area: "Cinema", text: "The 3D movie theater is the seat map: you pick a seat, recline it, sit down and watch the trailer playing on the screen from there, compare it with another seat and leave with your ticket." },
  rico: { area: "Finance", text: "A single 3D card crosses the page: it runs along the logo's line, which folds to write the 6 and the 0, turns into a phone and ends as the button to open an account." },
  fresta: { area: "Aesthetics", text: "A fictional clinic in 3D: enter a room, set the light, blanket and door, and leave with your WhatsApp message written. Plants and objects made with AI." },
  monster: { area: "Beverage", text: "Three claws rip the screen and the can takes over: it dives into a green wave, switches flavors with a tap and ends on ice. Scenery made with AI." },
  nvidia: { area: "Technology", text: "The RTX 5090 in 3D travels down the whole page: it dives into a green liquid, turns into six, opens into parts and slots into the motherboard, and the site powers on. Scenery made with AI." },
  mentos: { area: "Candy", text: "The refresh button is a mint: you press it, the foam rises and the page comes back in another flavor. The roll opens in 3D, the mint breaks in half and a train tells the story. Scenery made with AI." },
  "red-bull": { area: "Beverage", text: "Scrolling is falling from space: the can drops 100 km, and when you stop, the wings open. On the ground, the camera dives into the can and comes out in a shop with 16 flavors. Scenery made with AI." },
  "casa-vesper": { area: "Real estate", text: "A fictional house you visit on foot: each gesture leads to the next room, you stop and look around, open the scale model, see the floor plan and enter through the room you choose." },
};
export const works: Work[] = pt.works.map((w) => traduz(w, obras[w.slug], w.slug));
export const orbit = pt.orbit.map((o) => works.find((w) => w.slug === o.slug)!);
export const TONS = pt.TONS;
export const vitrine = pt.vitrine.map((o) => works.find((w) => w.slug === o.slug)!);

export const workGroups = pt.workGroups.map((g) => ({ ...g, label: { reais: "Real businesses", conceitos: "Concepts" }[g.id] ?? g.label }));

export const tests = pt.tests;
export const numeros = { ...pt.numeros, sistemas: systems.map((s) => s.name) };

const servicos: Record<string, Omit<Service, "id" | "example"> & { note: string }> = {
  landing: {
    name: "Landing page",
    line: "One page, one goal",
    text: "For an ad, a launch or a campaign. The offer, the proof and the contact button on a single page, with no menu to get lost in.",
    items: ["Copy and order designed for action", "Fast on mobile", "Straight to WhatsApp or a form", "Ready to measure your ads"],
    ask: "a landing page",
    note: "unofficial concept, in layers",
  },
  institucional: {
    name: "Company website",
    line: "Your company's home on the internet",
    text: "Who you are, what you do and why to trust you, at your own address. For people who look you up before getting in touch.",
    items: ["Custom pages, no ready-made template", "Ready for Google", "Domain in your name", "A dashboard for your team to publish, if you need it"],
    ask: "a company website",
    note: "client, association of food engineers",
  },
  loja: {
    name: "Online store",
    line: "Your product on sale all day long",
    text: "From a catalog with orders on WhatsApp to a full store with payments, stock and delivery. You start at the right size.",
    items: ["Pix and card payments", "Order dashboard", "Stock, variations and shipping", "Size guide, filters and search"],
    ask: "an online store",
    note: "my own brand, with orders on WhatsApp",
  },
  sistema: {
    name: "Web system and SaaS",
    line: "The software your operation needs",
    text: "Login, customer area, management dashboard, reports and integrations. It's what I do every day on large systems.",
    items: ["Access by user role", "Cloud database", "Integration with what you already use", "Automated tests"],
    ask: "a web system",
    note: "my own product, open and free",
  },
  ia: {
    name: "AI and automation",
    line: "Less repetitive work for your team",
    text: "An assistant that answers with the information you approved, and routines someone does by hand today running on their own.",
    items: ["Assistant on your website or WhatsApp", "Calls a person when it goes off script", "Spreadsheets, records and automatic alerts", "Consulting to know where to start"],
    ask: "an AI or automation project",
    note: "client, AI assistant inside the website",
  },
};
export const services: Service[] = pt.services.map((s) => {
  const { note, ...texto } = servicos[s.id];
  return { ...s, ...texto, example: { ...s.example, note } };
});

export const steps = [
  { title: "Conversation", text: "You tell me what you need on WhatsApp. I ask what's missing and tell you what makes sense, even if it's something smaller." },
  { title: "Proposal", text: "Scope, timeline and investment in writing, so you can decide with no rush." },
  { title: "Preview", text: "You see it working on your phone and ask for changes before it goes live." },
  { title: "Live", text: "I publish it on your domain and follow the first days closely." },
];

export const faq = [
  { q: "How much does it cost?", a: "It depends on what you need. Tell me the type of project and what you already have, and I'll send you a written proposal." },
  { q: "Do I need to have everything ready?", a: "No. Tell me the idea and what you want to solve. I'll send you a simple list and help with the copy." },
  { q: "How long does it take?", a: "A landing page moves much faster than a system. The timeline for your project is written in the proposal." },
  { q: "Is the domain in my name?", a: "Always. It's registered to you or your company and stays yours even if we stop working together." },
  { q: "Who will I talk to?", a: "Me, from the first contact to launch." },
  { q: "Do you work outside Goiânia?", a: "Yes. In person in Goiânia and the surrounding area, and remotely." },
];

export const education = {
  school: "PUC Goiás",
  course: "Bachelor of Science in Computer Science",
  period: "2021 to 2026",
  points: [
    "Bachelor's thesis: FitJourneyAI, an AI fitness tracking assistant on Telegram.",
    "Academic tutor in programming and logic in the second half of 2021.",
    "Brazilian Informatics Olympiad and SBC Programming Marathon.",
  ],
};

export const courses = [
  "REST APIs with Spring Boot 3, Java and Docker on AWS (2024)",
  "Domain-Driven Design: tactical modeling and patterns (2023)",
  "Authentication and Keycloak (2023)",
  "Docker Swarm and Kubernetes (2023)",
  "TDD and Java with JUnit (2022)",
  "Brazilian data protection law (LGPD) and ISO 9001 applied to quality (2024)",
];

export const languages = [
  { name: "Portuguese", level: "native" },
  { name: "English", level: "advanced (C1)" },
];
