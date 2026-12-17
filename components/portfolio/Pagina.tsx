import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Carreira, { type Etapa } from "@/components/portfolio/Carreira";
import Field from "@/components/portfolio/Field";
import Galeria from "@/components/portfolio/Galeria";
import Palco from "@/components/portfolio/Palco";
import Pedido from "@/components/portfolio/Pedido";
import Pedra from "@/components/portfolio/Pedra";
import Testes from "@/components/portfolio/Testes";
import Topbar from "@/components/portfolio/Topbar";
import Trilho from "@/components/portfolio/Trilho";
import VideoPlayer from "@/components/portfolio/VideoPlayer";
import { conteudo } from "@/data/conteudo";
import { links, SITE_URL, waLink, type Job } from "@/data/portfolio";
import { textos, type Idioma } from "@/data/textos";
import "./portfolio.css";

// Arte opcional (reference/portfolio/CODEX.md): entra sozinha quando o arquivo existe na hora do build.
const arte = (arquivo: string) => {
  const caminho = `/portfolio/arte/${arquivo}`;
  return existsSync(join(process.cwd(), "public", caminho)) ? caminho : null;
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

// A tela de carregamento e a logo são as da página inicial, lidas de lá na hora do build: mudou lá, muda aqui.
const inicial = readFileSync(join(process.cwd(), "public/index.html"), "utf8");
const recorta = (de: string, ate: string) => {
  const a = inicial.indexOf(de);
  const b = inicial.indexOf(ate, a);
  if (a < 0 || b < 0) throw new Error(`public/index.html mudou: não achei ${de}`);
  return inicial.slice(a + de.length, b);
};
const abertura = recorta('<div class="ab" aria-hidden="true">', '<div class="page">').replace(/<\/div>\s*$/, "");
const logo = `${recorta('<span class="lg">', "</svg>")}</svg>`;
const bandeiras = recorta('<span class="bandeiras" aria-hidden="true">', "</span>");
// Quem só trocou de idioma não vê a tela de carregamento de novo.
const espera =
  "(function(h,t){try{t=sessionStorage.getItem('troca-idioma');sessionStorage.removeItem('troca-idioma')}catch(e){}if(!t&&!matchMedia('(prefers-reduced-motion: reduce)').matches){h.classList.add('ab-espera');setTimeout(function(){h.classList.remove('ab-espera')},7000)}})(document.documentElement)";

const fora = { target: "_blank", rel: "noopener" };

function Emprego({ job, children }: { job: Job; children?: React.ReactNode }) {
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
      <ul className="pontos">
        {job.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {children}
      {job.stack.length > 0 && <p className="pilha">{job.stack.join(" · ")}</p>}
    </>
  );
}

export default function Pagina({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];
  const { courses, education, experience, facts, faq, languages, orbit, products, profile, services, skills, steps, systems, tests, workGroups, works } = conteudo(idioma);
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
    { id: "kyber", ano: "2026", nome: "Kyber", conteudo: <Emprego job={emprego("Kyber")} /> },
    {
      id: "minsait",
      ano: "2025",
      nome: t.abre.empresa,
      conteudo: (
        <Emprego job={emprego("Minsait")}>
          <h4>{t.exp.sistemas}</h4>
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
        </Emprego>
      ),
    },
    { id: "docnix", ano: "2022", nome: "DocNix", conteudo: <Emprego job={emprego("DocNix")} /> },
    { id: "jaime-camara", ano: "2022", nome: "Fundação Jaime Câmara", conteudo: <Emprego job={emprego("Fundação")} /> },
    {
      id: "formacao",
      ano: "2021",
      nome: t.exp.curso,
      conteudo: (
        <>
          <h3>{education.course}</h3>
          <p className="etapa-onde">
            {education.school} · {education.period}
          </p>
          <ul className="pontos">
            {education.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </>
      ),
    },
  ];

  return (
    <>
      <link rel="stylesheet" href="/links/abertura.css" precedence="default" />
      <script dangerouslySetInnerHTML={{ __html: espera }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <div className="ab" aria-hidden="true" data-fica="" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: abertura }} />

      <div className="page pf">
        <Topbar idioma={idioma} logo={logo} bandeiras={bandeiras} />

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
              <Pedra cor="verde" href="#contato">
                {t.pedirOrcamento}
              </Pedra>
              <Pedra cor="musgo" ponta="baixa" href="#experiencia">
                {t.abre.experiencia}
              </Pedra>
            </div>
          </Palco>

          <div className="noite">
            <Field />

            <section id="servicos" className="bloco" data-capitulo={t.secoes.servicos} aria-labelledby="t-servicos">
              <div className="cabeca">
                <h2 id="t-servicos">{t.servicos.titulo}</h2>
                <p>{t.servicos.texto}</p>
              </div>
              <div className="servicos">
                {services.map((service, k) => {
                  const obra = works.find((w) => w.slug === service.example.slug);
                  const produto = products.find((p) => p.image?.includes(`/${service.example.slug}.webp`));
                  const nome = obra?.name ?? produto!.name;
                  const objeto = arte(`servico-${service.id}.webp`);
                  return (
                    <details key={service.id} name="servicos" className="servico" open={k === 0}>
                      <summary>
                        <span className="servico-nome">{service.name}</span>
                        <span className="servico-linha">{service.line}</span>
                        <span className="degrau" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                      </summary>
                      <div className="servico-corpo">
                        <div>
                          <p className="servico-texto">{service.text}</p>
                          <ul>
                            {service.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                          <Pedra cor="verde" ponta="fora" href={waLink(t.servicos.zap(service.ask))} {...fora}>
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
                          {objeto && <img className="servico-arte" src={objeto} alt="" loading="lazy" decoding="async" />}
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
              <div className="cabeca">
                <h2 id="t-projetos">{t.projetos.titulo(works.length)}</h2>
                <p>{t.projetos.texto}</p>
              </div>
              <Galeria idioma={idioma} works={works} groups={workGroups} />
            </section>
          </div>

          <section id="experiencia" className="marmore" data-capitulo={t.secoes.experiencia} aria-labelledby="t-experiencia">
            <div className="bloco">
              <div className="exp-topo">
                <div>
                  <h2 id="t-experiencia">{t.exp.titulo}</h2>
                  <p className="exp-lead">{profile.summary}</p>
                  <div className="exp-acoes">
                    {profile.resumes.map((resume, k) => (
                      <Pedra key={resume.href} cor={k ? "marmore" : "noite"} ponta="baixa" href={resume.href} download>
                        {resume.label}
                      </Pedra>
                    ))}
                    {links
                      .filter((link) => link.id !== "email")
                      .map((link) => (
                        <Pedra key={link.id} cor="marmore" ponta="fora" href={link.href} {...fora}>
                          {link.label}
                        </Pedra>
                      ))}
                  </div>
                </div>
                <img
                  className="exp-foto"
                  src="/portfolio/igor/pensando-1200.webp"
                  srcSet="/portfolio/igor/pensando-760.webp 555w, /portfolio/igor/pensando-1200.webp 877w"
                  sizes="(max-width: 900px) 80vw, 480px"
                  alt={t.exp.foto}
                  width={877}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <dl className="numeros">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>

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
            <div className="cabeca">
              <h2 id="t-codigo">{t.codigo.titulo(tests)}</h2>
              <p>{t.codigo.texto}</p>
            </div>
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
            <div className="cabeca">
              <h2 id="t-como">{t.como}</h2>
            </div>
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
                <details key={item.q}>
                  <summary>
                    {item.q}
                    <span className="degrau" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section id="contato" className="contato" data-capitulo={t.secoes.contato} aria-labelledby="t-contato">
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
