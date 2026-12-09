import type { Metadata } from "next";
import Field from "@/components/portfolio/Field";
import Topbar from "@/components/portfolio/Topbar";
import VideoPlayer from "@/components/portfolio/VideoPlayer";
import {
  courses,
  education,
  experience,
  facts,
  languages,
  links,
  products,
  profile,
  SITE_URL,
  skills,
  works,
} from "@/data/portfolio";
import "./portfolio.css";
import type { CSSProperties } from "react";

// Paleta do /portfolio (canais RGB, usados como rgb(var(--c) / alfa) no CSS). Cada bloco ganha a sua cor.
const C = {
  green: "82 255 125",
  teal: "45 226 200",
  sky: "92 196 255",
  violet: "167 139 250",
  amber: "255 196 107",
  rose: "255 122 168",
};
const tint = (c: string) => ({ "--c": c }) as CSSProperties;
const factColors = [C.green, C.sky, C.violet, C.amber];
const jobColors: Record<string, string> = { "Minsait · Grupo Indra": C.sky, DocNix: C.violet, Kyber: C.green, "Fundação Jaime Câmara": C.amber };
const skillColors = [C.amber, C.sky, C.teal, C.violet];
const productColors = [C.teal, C.violet, C.rose];
const kindColors: Record<string, string> = { Cliente: C.green, "Marca própria": C.amber, "Site de atleta": C.sky, Conceito: C.violet };

const title = "Igor de Castro · Desenvolvedor Full Stack Pleno";
const description =
  "Portfólio e currículo de Igor de Castro: Desenvolvedor Full Stack Pleno (Java, Spring Boot, Angular, React) na Minsait · Grupo Indra e cofundador da Kyber.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/portfolio/" },
  openGraph: { url: "/portfolio/", title, description },
  twitter: { title, description },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: `${SITE_URL}/portfolio/`,
  image: `${SITE_URL}${profile.photo}`,
  email: `mailto:${profile.email}`,
  worksFor: { "@type": "Organization", name: "Minsait" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Pontifícia Universidade Católica de Goiás" },
  address: { "@type": "PostalAddress", addressLocality: "Goiânia", addressRegion: "GO", addressCountry: "BR" },
  sameAs: links.filter((link) => link.id !== "email").map((link) => link.href),
};

const paths = {
  linkedin: "M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.97 1.97 0 1 0 5.3 6.94 1.97 1.97 0 0 0 5.25 3ZM20.44 13.4c0-3.07-1.64-4.5-3.83-4.5a3.3 3.3 0 0 0-3 1.65V8.5h-3.37V20h3.37v-5.7c0-1.5.29-2.95 2.14-2.95 1.83 0 1.86 1.71 1.86 3.05V20h3.37l-.54-6.6Z",
  github: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.1.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z",
  email: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.4l8 5.1 8-5.1V7H4Zm16 2.77-7.46 4.76a1 1 0 0 1-1.08 0L4 9.77V17h16V9.77Z",
};

function Icon({ d }: { d: string }) {
  return (
    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Play() {
  return (
    <span className="play" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M8 5.5v13l10.5-6.5L8 5.5Z" />
      </svg>
    </span>
  );
}

export default function Portfolio() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <Field />
      <div className="aurora" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="pf">
        <Topbar resume={profile.resumes[0].href} photo={profile.photo} />

        <header className="hero reveal">
          <span className="avatar">
            <img src={profile.photo} alt="Igor de Castro" width={220} height={220} fetchPriority="high" />
          </span>
          <div className="hero-copy">
            <p className="eyebrow">
              <i className="dot" aria-hidden="true" />
              {profile.location}
            </p>
            <h1>{profile.name}</h1>
            <p className="role">
              {profile.role}
              <span>{profile.focus}</span>
            </p>
          </div>
          <p className="summary">{profile.summary}</p>
          <div className="actions">
            {profile.resumes.map((resume, k) => (
              <a key={resume.href} className={k === 0 ? "btn btn-main" : "btn"} href={resume.href} download>
                {resume.label}
              </a>
            ))}
            {links.map((link) => (
              <a
                key={link.id}
                className="btn btn-icon"
                href={link.href}
                aria-label={link.label}
                title={link.label}
                {...(link.id === "email" ? {} : { target: "_blank", rel: "noopener" })}
              >
                <Icon d={paths[link.id]} />
              </a>
            ))}
          </div>
          <dl className="facts">
            {facts.map((fact, k) => (
              <div key={fact.label} style={tint(factColors[k % factColors.length])}>
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section id="experiencia" className="section reveal" aria-labelledby="t-exp">
          <h2 id="t-exp">Experiência</h2>
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.company} className="job card-c" style={tint(jobColors[job.company] ?? C.green)}>
                <div className="job-head">
                  <h3>{job.company}</h3>
                  <p className="job-detail">{job.detail}</p>
                </div>
                <ul className="job-roles">
                  {job.roles.map((role) => (
                    <li key={role.title}>
                      <strong>{role.title}</strong>
                      <span>{role.period}</span>
                    </li>
                  ))}
                </ul>
                <ul className="job-points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {job.stack.length > 0 && (
                  <p className="chips">
                    {job.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section id="competencias" className="section reveal" aria-labelledby="t-skills">
          <h2 id="t-skills">Competências</h2>
          <div className="skills">
            {skills.map((group, k) => (
              <div key={group.group} className="skill card-c" style={tint(skillColors[k % skillColors.length])}>
                <h3>{group.group}</h3>
                <p className="chips">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="projetos" className="section reveal" aria-labelledby="t-proj">
          <h2 id="t-proj">Projetos</h2>
          <h3 className="sub sub-first">Open source</h3>
          <p className="section-lead">Ferramentas gratuitas que desenvolvo e mantenho, com o código aberto no GitHub para a comunidade.</p>
          <div className="products">
            {products.map((product, k) => (
              <article
                key={product.name}
                className={product.image ? "product card-c" : "product product-text card-c"}
                style={tint(productColors[k % productColors.length])}
              >
                {product.image && product.video && (
                  <button
                    type="button"
                    className="shot"
                    data-video={product.video}
                    data-title={product.name}
                    data-href={product.href}
                    aria-label={`Ver vídeo de ${product.name}`}
                  >
                    <img src={product.image} alt="" width={960} height={600} loading="lazy" decoding="async" />
                    <Play />
                  </button>
                )}
                <div className="product-body">
                  <h3>{product.name}</h3>
                  <p className="tagline">{product.tagline}</p>
                  <p>{product.text}</p>
                  <ul className="metrics">
                    {product.metrics.map((metric) => (
                      <li key={metric}>{metric}</li>
                    ))}
                  </ul>
                  <p className="chips">
                    {product.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </p>
                  <p className="more-row">
                    <a className="more" href={product.href} target="_blank" rel="noopener">
                      {product.linkLabel} <span aria-hidden="true">↗</span>
                    </a>
                    {product.repo && (
                      <a className="more more-soft" href={product.repo} target="_blank" rel="noopener">
                        Código <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <h3 className="sub">Sites que desenvolvi na Kyber</h3>
          <p className="section-lead">Do layout à publicação. Toque em um projeto para ver a gravação de tela. Conceitos são marcas fictícias, feitas para explorar técnica.</p>
          <ul className="works">
            {works.map((item) => (
              <li key={item.slug}>
                <button
                  type="button"
                  className="work card-c"
                  style={tint(kindColors[item.kind] ?? C.green)}
                  data-video={item.video}
                  data-title={item.name}
                  data-href={item.href}
                  aria-label={`Ver vídeo de ${item.name}`}
                >
                  <span className="work-shot">
                    <img src={`/portfolio/projects/${item.slug}.webp`} alt="" width={960} height={600} loading="lazy" decoding="async" />
                    <Play />
                  </span>
                  <span className="work-body">
                    <span className="work-meta">
                      <span className="kind">{item.kind}</span>
                      {item.area}
                    </span>
                    <strong>{item.name}</strong>
                    <span className="work-text">{item.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section id="formacao" className="section reveal" aria-labelledby="t-edu">
          <h2 id="t-edu">Formação</h2>
          <div className="edu">
            <div className="edu-main card-c" style={tint(C.sky)}>
              <h3>{education.course}</h3>
              <p className="job-detail">
                {education.school} · {education.period}
              </p>
              <ul className="job-points">
                {education.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div className="card-c" style={tint(C.teal)}>
              <h3>Cursos</h3>
              <ul className="plain">
                {courses.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
            </div>
            <div className="card-c" style={tint(C.rose)}>
              <h3>Idiomas</h3>
              <ul className="plain">
                {languages.map((language) => (
                  <li key={language.name}>
                    <strong>{language.name}</strong>: {language.level}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <footer className="contact reveal">
          <span className="contact-glow" aria-hidden="true" />
          <h2>Vamos conversar?</h2>
          <p>Respondo por e-mail ou LinkedIn.</p>
          <div className="actions">
            <a className="btn btn-main" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="btn" href={links[0].href} target="_blank" rel="noopener">
              LinkedIn
            </a>
            <a className="btn" href={profile.resumes[0].href} download>
              Baixar currículo
            </a>
          </div>
          <p className="copy">© 2026 · Igor de Castro</p>
        </footer>
      </div>

      <VideoPlayer />
    </>
  );
}
