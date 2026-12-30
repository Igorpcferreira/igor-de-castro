import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Carreira, { type Etapa } from "@/components/portfolio/Carreira";
import Field from "@/components/portfolio/Field";
import Galeria from "@/components/portfolio/Galeria";
import Palco from "@/components/portfolio/Palco";
import { Abre, Cabeca, Conta, Degrau, Fiada, Muralha, Pontos } from "@/components/portfolio/pecas";
import Pedido from "@/components/portfolio/Pedido";
import Pedra from "@/components/portfolio/Pedra";
import Testes from "@/components/portfolio/Testes";
import Topbar from "@/components/portfolio/Topbar";
import Trilho from "@/components/portfolio/Trilho";
import Viagem from "@/components/portfolio/Viagem";
import VideoPlayer from "@/components/portfolio/VideoPlayer";
import { conteudo } from "@/data/conteudo";
import { PUBLICO } from "@/data/publico";
import { links, SITE_URL, waLink, type Job } from "@/data/portfolio";
import { textos, type Idioma } from "@/data/textos";
import "./portfolio.css";

// Arte opcional (reference/portfolio/CODEX.md): entra sozinha quando o arquivo existe na hora do build.
const arte = (arquivo: string) => {
  const caminho = `/portfolio/arte/${arquivo}`;
  return existsSync(join(PUBLICO, caminho)) ? caminho : null;
};
const og = arte("og-portfolio.jpg") ?? "/og-image.jpg";

export const metadados = (idioma: Idioma): Metadata => {
  const { titulo: title, descricao: description, url, og: locale } = textos[idioma];
  return {
    title,
    description,
    alternates: { canonical: url, languages: { "pt-BR": textos.pt.url, en: textos.en.url, "x-default": textos.pt.url } },
    openGraph: { type: "website", siteName: "Igor de Castro", locale, url, title, description, images: [{ url: og, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [og] },
  };
};

// A logo e as bandeiras são as da página inicial, lidas de lá na hora do build: mudou lá, muda aqui.
// A tela de carregamento é só do portfólio (abertura.html): a página inicial abre direto (Igor, 29/12/2026).
const inicial = readFileSync(join(PUBLICO, "index.html"), "utf8");
const recorta = (de: string, ate: string) => {
  const a = inicial.indexOf(de);
  const b = inicial.indexOf(ate, a);
  if (a < 0 || b < 0) throw new Error(`public/index.html mudou: não achei ${de}`);
  return inicial.slice(a + de.length, b);
};
const abertura = readFileSync(join(process.cwd(), "components/portfolio/abertura.html"), "utf8");
const logo = `${recorta('<span class="lg">', "</svg>")}</svg>`;
const bandeiras = recorta('<span class="bandeiras" aria-hidden="true">', "</span>");
// Quem só trocou de idioma não vê a tela de carregamento de novo.
const espera =
  "(function(h,t){try{t=sessionStorage.getItem('troca-idioma');sessionStorage.removeItem('troca-idioma')}catch(e){}if(!t&&!matchMedia('(prefers-reduced-motion: reduce)').matches){h.classList.add('ab-espera');setTimeout(function(){h.classList.remove('ab-espera')},7000)}})(document.documentElement)";

const fora = { target: "_blank", rel: "noopener" };

function Emprego({ job, fiz, children }: { job: Job; fiz?: string; children?: React.ReactNode }) {
  return (
    <>
      <h3>{job.company}</h3>
      <p className="etapa-onde">{job.detail}</p>
      <ul className="cargos">
        {job.roles.map((role) => (
          <li key={role.title}>
            <strong>{role.title}</strong>
            <span>{role.period}</span>
          </li>
        ))}
      </ul>
      {fiz ? (
        <Abre titulo={fiz}>
          <Pontos itens={job.points} />
        </Abre>
      ) : (
        <Pontos itens={job.points} />
      )}
      {children}
      {job.stack.length > 0 && <p className="pilha">{job.stack.join(" · ")}</p>}
    </>
  );
}

export default function Pagina({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];
  // Topo e abertura abrem a conversa direto (Igor, 29/12/2026); quem quer detalhar o pedido usa a seção de contato.
  const zap = waLink(`${t.pedido.oi}${t.pedido.geral}.`);
  const { courses, education, experience, faq, languages, numeros, orbit, products, profile, services, skills, steps, systems, tests, vitrine, workGroups, works } = conteudo(idioma);
  // Quantos projetos diferentes a página mostra, somando a órbita e a galeria: é o número de pedras acesas no muro.
  const naPagina = new Set([...orbit, ...vitrine].map((w) => w.slug)).size;
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: `${SITE_URL}${t.url}`,
    image: `${SITE_URL}${profile.photo}`,
    email: `mailto:${profile.email}`,
    worksFor: { "@type": "Organization", name: "Minsait" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Pontifícia Universidade Católica de Goiás" },
    address: { "@type": "PostalAddress", addressLocality: "Goiânia", addressRegion: "GO", addressCountry: "BR" },
    sameAs: links.filter((link) => link.id !== "email").map((link) => link.href),
  };

  const emprego = (nome: string) => experience.find((job) => job.company.startsWith(nome))!;
  const etapas: Etapa[] = [
    { id: "kyber", curto: "Kyber", nome: "Kyber", conteudo: <Emprego job={emprego("Kyber")} /> },
    {
      id: "minsait",
      curto: "Minsait",
      nome: t.abre.empresa,
      conteudo: (
        <Emprego job={emprego("Minsait")}>
          <Abre titulo={t.exp.sistemas}>
          <ul className="sistemas">
            {systems.map((s) => (
              <li key={s.name}>
                <div>
                  <strong>{s.name}</strong>
                  <span>{s.area}</span>
                  <span>{s.period}</span>
                </div>
                <p>
                  {s.what} <span>{s.stack}.</span>
                </p>
              </li>
            ))}
          </ul>
          </Abre>
        </Emprego>
      ),
    },
    { id: "docnix", curto: "DocNix", nome: "DocNix", conteudo: <Emprego job={emprego("DocNix")} fiz={t.exp.fiz} /> },
    { id: "jaime-camara", curto: "Jaime Câmara", nome: "Fundação Jaime Câmara", conteudo: <Emprego job={emprego("Fundação")} fiz={t.exp.fiz} /> },
    {
      id: "formacao",
      curto: "PUC Goiás",
      nome: t.exp.curso,
      conteudo: (
        <>
          <h3>{education.course}</h3>
          <p className="etapa-onde">
            {education.school} · {education.period}
          </p>
          <Pontos itens={education.points} />
        </>
      ),
    },
  ];

  return (
    <>
      <link rel="stylesheet" href="/links/topo.css" precedence="default" />
      <link rel="stylesheet" href="/links/abertura.css" precedence="default" />
      <script dangerouslySetInnerHTML={{ __html: espera }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <div className="ab" aria-hidden="true" data-fica="" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: abertura }} />

      <div className="page pf">
        <Topbar idioma={idioma} zap={zap} logo={logo} bandeiras={bandeiras} />

        <main>
          <Palco idioma={idioma} telas={orbit}>
            <p className="abre-frase">{t.abre.frase}</p>
            <p className="abre-quem">
              {profile.role}
              {t.abre.na}
              <span className="junto">{t.abre.empresa}</span>
              {t.abre.e}
              <a href={profile.kyber} {...fora}>
                Kyber
              </a>
              {t.abre.fim}
            </p>
            <div className="abre-acoes">
              <Pedra peso="forte" ponta="zap" href={zap} {...fora}>
                {t.pedirOrcamento}
              </Pedra>
              <Pedra peso="leve" ponta="baixa" href="#experiencia">
                {t.abre.experiencia}
              </Pedra>
            </div>
          </Palco>

          <div className="noite">
            <Field />
            <Viagem />

            <section id="numeros" className="bloco" data-capitulo={t.numeros.secao} aria-labelledby="t-numeros">
              <Cabeca id="t-numeros" titulo={t.numeros.titulo} />
              <div className="muro">
                <Conta grande valor={`+${numeros.projetos}`} rotulo={t.numeros.projetos(naPagina)} pedras={numeros.projetos} acesas={naPagina} />
                <div className="muro-lado">
                  <Conta valor={`+${numeros.anos.length}`} rotulo={t.numeros.anos} pedras={numeros.anos.length} nomes={numeros.anos} />
                  <Conta valor={String(numeros.sistemas.length)} rotulo={t.numeros.sistemas} pedras={numeros.sistemas.length} nomes={numeros.sistemas} />
                </div>
              </div>
            </section>

            <section id="servicos" className="bloco" data-capitulo={t.secoes.servicos} aria-labelledby="t-servicos">
              <Cabeca id="t-servicos" titulo={t.servicos.titulo}>
                {t.servicos.texto}
              </Cabeca>
              <div className="servicos">
                {services.map((service, k) => {
                  const obra = works.find((w) => w.slug === service.example.slug);
                  const produto = products.find((p) => p.image?.includes(`/${service.example.slug}.webp`));
                  const nome = obra?.name ?? produto!.name;
                  return (
                    <details key={service.id} name="servicos" className="servico" open={k === 0}>
                      <summary>
                        <span className="servico-nome">{service.name}</span>
                        <span className="servico-linha">{service.line}</span>
                        <Degrau />
                      </summary>
                      <div className="servico-corpo">
                        <div>
                          <p className="servico-texto">{service.text}</p>
                          <Pontos itens={service.items} />
                          <Pedra peso="forte" ponta="zap" href={waLink(t.servicos.zap(service.ask))} {...fora}>
                            {t.pedirOrcamento}
                          </Pedra>
                        </div>
                        <button
                          type="button"
                          className="servico-prova"
                          data-video={obra?.video ?? produto!.video}
                          data-title={nome}
                          data-href={obra?.href ?? produto!.href}
                          data-text={obra?.text ?? produto!.text}
                          aria-label={t.verVideoDe(nome)}
                        >
                          <img src={produto?.image ?? `/portfolio/projects/${service.example.image ?? service.example.slug}.webp`} alt="" width={960} height={600} loading="lazy" decoding="async" />
                          <span>
                            <strong>{nome}</strong> {service.example.note}
                          </span>
                        </button>
                      </div>
                    </details>
                  );
                })}
              </div>
            </section>

            <section id="projetos" className="bloco" data-capitulo={t.secoes.projetos} aria-labelledby="t-projetos">
              <Cabeca id="t-projetos" titulo={t.projetos.titulo(vitrine.length)}>
                {t.projetos.texto}
              </Cabeca>
              <Galeria idioma={idioma} works={vitrine} groups={workGroups} />
            </section>
          </div>

          <section id="experiencia" className="marmore tema-marmore" data-capitulo={t.secoes.experiencia} aria-labelledby="t-experiencia">
            <Muralha falta={{ pc: 9, cel: 4 }} />
            <div className="bloco">
              <div className="exp-topo">
                <div>
                  <h2 id="t-experiencia" className="virada">
                    {t.exp.titulo.map((frase) => (
                      <span key={frase}>{frase} </span>
                    ))}
                  </h2>
                  <p className="exp-lead">{profile.summary}</p>
                  <div className="exp-acoes">
                    {profile.resumes.map((resume, k) => (
                      <Pedra key={resume.href} peso={k ? "leve" : "forte"} ponta="baixa" href={resume.href} download>
                        {resume.label}
                      </Pedra>
                    ))}
                    {links
                      .filter((link) => link.id !== "email")
                      .map((link) => (
                        <Pedra key={link.id} peso="leve" ponta="fora" href={link.href} {...fora}>
                          {link.label}
                        </Pedra>
                      ))}
                  </div>
                </div>
                <div className="exp-retrato">
                  <img
                  className="exp-foto"
                  src="/portfolio/igor/pensando-1200.webp?v=20261221"
                  srcSet="/portfolio/igor/pensando-760.webp?v=20261221 555w, /portfolio/igor/pensando-1200.webp?v=20261221 877w"
                  sizes="(max-width: 900px) 80vw, 480px"
                  alt={t.exp.foto}
                  width={877}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  />
                  <Fiada pedras={[3, 5, 4]} />
                </div>
                <Fiada pedras={[4, 3, 5, 3, 4, 6, 3]} acesa={4} />
              </div>
              <Carreira etapas={etapas} legenda={t.exp.castro} />

              <div id="competencias" className="sabe">
                {skills.map((group) => (
                  <div key={group.group}>
                    <h3>{group.group}</h3>
                    <p>{group.items.join(", ")}</p>
                  </div>
                ))}
                <div>
                  <h3>{t.exp.cursos}</h3>
                  <ul>
                    {courses.map((course) => (
                      <li key={course}>{course}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>{t.exp.idiomas}</h3>
                  <p>{languages.map((language) => `${language.name} ${language.level}`).join(", ")}</p>
                </div>
              </div>
            </div>
          </section>

          <section id="codigo" className="bloco codigo" data-capitulo={t.secoes.codigo} aria-labelledby="t-codigo">
            <Cabeca id="t-codigo" titulo={t.codigo.titulo(tests)}>
              {t.codigo.texto}
            </Cabeca>
            <Testes total={tests} rotulo={t.codigo.pontos(tests)} />
            <div className="produtos">
              {products.map((product) => (
                <article key={product.name} className={product.image ? "produto" : "produto produto-texto"}>
                  {product.image && (
                    <button type="button" className="produto-tela" data-video={product.video} data-title={product.name} data-href={product.href} data-text={product.text} aria-label={t.verVideoDe(product.name)}>
                      <img src={product.image} alt="" width={960} height={600} loading="lazy" decoding="async" />
                    </button>
                  )}
                  <div>
                    <h3>{product.name}</h3>
                    <p className="produto-linha">{product.tagline}</p>
                    <p>{product.text}</p>
                    <ul>
                      {product.metrics.map((metric) => (
                        <li key={metric}>{metric}</li>
                      ))}
                    </ul>
                    <p className="pilha">{product.stack.join(" · ")}</p>
                    <p className="produto-links">
                      <a href={product.href} {...fora}>
                        {product.linkLabel} <span aria-hidden="true">↗</span>
                      </a>
                      {product.repo && (
                        <a href={product.repo} {...fora}>
                          {t.codigo.repo} <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="como-funciona" className="bloco" data-capitulo={t.secoes.como} aria-labelledby="t-como">
            <Cabeca id="t-como" titulo={t.como} />
            <ol className="degraus">
              {steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="duvidas">
              {faq.map((item) => (
                <Abre key={item.q} titulo={item.q}>
                  <p>{item.a}</p>
                </Abre>
              ))}
            </div>
          </section>

          <section id="contato" className="contato tema-neon" data-capitulo={t.secoes.contato} aria-labelledby="t-contato">
            <Muralha falta={{ pc: 8, cel: 4 }} />
            <div className="bloco">
              <Pedido idioma={idioma} services={services}>
                <h2 id="t-contato">{t.pedido.titulo}</h2>
                <p>{t.pedido.texto}</p>
              </Pedido>
            </div>
          </section>
        </main>

        <footer className="pe">
          <p>
            <strong>{profile.name}</strong>
            <span>{profile.location}</span>
          </p>
          <nav aria-label={t.pe.nav}>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            {links
              .filter((link) => link.id !== "email")
              .map((link) => (
                <a key={link.id} href={link.href} {...fora}>
                  {link.label}
                </a>
              ))}
            <a href={profile.kyber} {...fora}>
              Kyber
            </a>
            <a href="/">{t.pe.inicial}</a>
          </nav>
        </footer>

        <Trilho />
      </div>

      <VideoPlayer idioma={idioma} />
      <script src="/links/abertura.js" defer />
    </>
  );
}
