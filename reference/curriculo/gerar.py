"""Gera os dois currículos em PDF (português e inglês) a partir do texto abaixo.

Uso, na raiz do projeto:  python reference/curriculo/gerar.py
Saída: public/Igor_de_Castro_Resume_pt-BR_2026.pdf e public/Igor_de_Castro_Resume_EN_2026.pdf

Feito para ser lido por robô de recrutamento (ATS): uma coluna, texto de verdade, títulos de seção comuns, cargo, empresa
e data na mesma linha, nada de tabela, ícone, foto, barra de nível ou texto em imagem. Não use letter-spacing nem
ligadura: alguns leitores quebram a palavra. Depois de gerar, rode conferir.py.

Regras de conteúdo (iguais às do /portfolio): versão de tecnologia só nas competências (recrutador filtra por ela); o projeto de defesa vai sem nome de sistema nem de cliente, e nenhuma
informação entra sem fonte (currículo anterior, repositórios ou data/portfolio.ts).
"""
import base64
import html
import pathlib
import sys
import tempfile

from playwright.sync_api import sync_playwright

AQUI = pathlib.Path(__file__).parent
PUBLIC = AQUI.parents[1] / "public"
FONE, EMAIL = "+55 62 98300-8852", "igorpcferreira@gmail.com"

PT = {
    "lang": "pt-BR", "arquivo": "Igor_de_Castro_Resume_pt-BR_2026.pdf",
    "titulo": "Currículo - Igor de Castro - Desenvolvedor Full Stack Pleno",
    "assunto": "Currículo de Igor de Castro, Desenvolvedor Full Stack Pleno (Java, Spring Boot, Angular, React)",
    "cargo": "Desenvolvedor Full Stack Pleno",
    "foco": "Java, Spring Boot, Quarkus, Angular, React e modernização de sistemas",
    "local": "Goiânia, GO, Brasil (híbrido ou remoto)",
    "secoes": [
        ("Resumo profissional", [
            ("p", "Desenvolvedor Full Stack Pleno com mais de quatro anos de experiência em tecnologia e atuação contínua em desenvolvimento de software desde 2022. Na Minsait, empresa do Grupo Indra, desenvolve e moderniza sistemas corporativos de grande porte para o setor público, nas áreas de saúde, trânsito e defesa, com Java, Spring Boot, Quarkus, Angular, Vue, PostgreSQL e Oracle. Experiência em migração de sistemas legados para versões atuais de Angular, Java e Spring Boot sem perda das regras de negócio. Cofundador da Kyber, estúdio de sites, automação e IA, e autor de aplicativos de código aberto com 959 testes automatizados."),
        ]),
        ("Competências técnicas", [
            ("k", "Backend", "Java 11/17/21/25, Spring Boot 2/3/4, Quarkus, APIs REST, JWT, JPA/Hibernate, Maven, MapStruct, JSF, Node.js, NestJS"),
            ("k", "Frontend", "Angular 16/17/21, AngularJS, React 19, Next.js 16, Vue, TypeScript, JavaScript, HTML/CSS, Tailwind, Three.js"),
            ("k", "Dados e infraestrutura", "PostgreSQL, Oracle, Microsoft SQL Server, MySQL, Redis, Flyway, Docker, Git, GitLab, Bitbucket, Jenkins, Bamboo"),
            ("k", "Qualidade e arquitetura", "SonarQube, JUnit, Vitest, Playwright, testes unitários e E2E, Clean Architecture, DDD, Scrum"),
            ("k", "IA e automação", "Integração com modelos da OpenAI, Whisper, n8n, assistentes para sites e Telegram"),
        ]),
        ("Experiência profissional", [
            ("job", "Desenvolvedor Full Stack Pleno", "Minsait (Grupo Indra)", "mar 2025 - atual", "Goiânia, GO | Híbrido | Fábrica de software"),
            ("li", "Desenvolvimento e manutenção de sistemas corporativos de grande porte: análise técnica, estimativa, implementação, testes, homologação e sustentação."),
            ("li", "APIs, regras de negócio, validações, integrações e acesso a dados com Java, Spring Boot e Quarkus; interfaces com Angular, Vue e TypeScript."),
            ("li", "Migração de telas e servidores legados para versões atuais de Angular, Java e Spring Boot, sem perder regras de negócio."),
            ("li", "Criação e otimização de consultas SQL em PostgreSQL e Oracle, com foco em consistência e desempenho."),
            ("li", "Análise estática de código com SonarQube e rotina ágil com analistas, QA, arquitetura, DBA e gestão técnica."),
            ("sub", "Projetos na Minsait"),
            ("proj", "SCMS, Secretaria de Estado da Saúde de Goiás", "out 2026 - atual", "Sistema de controle de mandados de segurança da saúde, da ação judicial ao pedido, ao estoque e à dispensação do medicamento. Evolução da versão nova e da antiga em paralelo. Angular, Java, Spring Boot e JSF."),
            ("proj", "SINAVISA, Secretaria de Estado da Saúde de Goiás", "out 2026 - atual", "Sistema de vigilância sanitária: requerimentos, inspeções, análise de projeto arquitetônico, multas e relatórios de fiscalização. Java, Spring Boot, JSF e PostgreSQL."),
            ("proj", "Modernização de sistema corporativo da área de defesa", "set 2025 - ago 2026", "Evolução e sustentação na arquitetura antiga e, a partir de abril de 2026, migração para uma arquitetura atual, com APIs REST e JWT. Java, Spring Boot, Angular e Oracle."),
            ("proj", "SRIE, Secretaria de Estado da Saúde de Goiás", "dez 2025 - fev 2026", "Sistema de imunológicos para pessoas com situações especiais. Java, Spring Boot, AngularJS e PostgreSQL."),
            ("proj", "SIDOAR, Secretaria de Estado da Saúde de Goiás", "abr 2025 - set 2025", "Doação de órgãos e avaliação de receptores. Java, Spring Boot, AngularJS e PostgreSQL."),
            ("proj", "BATEU (Cidadão e Policial), CELEPAR", "mai 2025 - jun 2025", "Registro estadual de sinistros de trânsito do Paraná. Java, Quarkus, Vue e PostgreSQL."),
            ("proj", "SISESG, Secretaria de Estado da Saúde de Goiás", "mar 2025 - abr 2025", "Sistema da Escola de Saúde. Java, Spring Boot, AngularJS e PostgreSQL."),
            ("job", "Cofundador e Desenvolvedor Full Stack", "Kyber", "2026 - atual", "Estúdio de sites, automação e IA | somoskyber.com.br"),
            ("li", "Responsável da conversa com o cliente à publicação: escopo, proposta, desenvolvimento, entrega e relacionamento."),
            ("li", "Sites no ar para clientes de odontologia, associação profissional, barbearia e fotografia, com Next.js, React, Astro e WordPress."),
            ("li", "Tema e plugin próprios em WordPress, painel de notícias e assistente de IA que responde com as informações do site do cliente."),
            ("job", "Desenvolvedor Full Stack Júnior", "DocNix", "abr 2024 - mar 2025", ""),
            ("job2", "Desenvolvedor Full Stack Trainee", "DocNix", "jun 2023 - abr 2024"),
            ("job2", "Desenvolvedor Full Stack Estagiário", "DocNix", "ago 2022 - jun 2023", "Goiânia, GO | Híbrido | Plataforma de gestão integrada da qualidade"),
            ("li", "Duas promoções internas, de Estagiário a Trainee e a Júnior, com autonomia crescente em demandas mais complexas."),
            ("li", "APIs, regras de negócio, processamento de dados, comunicação entre módulos e componentes reutilizáveis com Java, Spring Boot, AngularJS e Angular."),
            ("li", "Consultas SQL em PostgreSQL, Oracle e MySQL, e correção de incidentes reais de clientes em homologação e produção."),
            ("li", "Participação em arquitetura de software, ambientes Docker e cerimônias ágeis."),
            ("job", "Suporte Técnico", "Fundação Jaime Câmara", "abr 2022 - jul 2022", "Goiânia, GO | Presencial"),
            ("li", "Instalação e configuração de sistemas, manutenção preventiva, diagnóstico de hardware e software e atendimento remoto."),
        ]),
        ("Projetos próprios", [
            ("proj", "Compressify", "compressify-free.vercel.app", "Compressão e conversão de imagens em lote, offline, 100% no navegador, com Web Workers e WebAssembly. 504 testes automatizados (389 unitários e de integração, 115 E2E). Lighthouse 95 em desempenho e 100 em acessibilidade, boas práticas e SEO. Next.js, React, TypeScript, Vitest e Playwright."),
            ("proj", "QR Code Studio", "qr-code-studio-free.vercel.app", "Gerador vetorial com nove tipos de conteúdo, Pix, exportação em SVG, PDF e PNG, geração em lote por CSV e leitura automática de cada código antes de exportar. 455 testes automatizados (369 unitários e de integração, 86 E2E). Next.js, TypeScript, pdf-lib e jsQR."),
            ("proj", "FitJourneyAI (TCC)", "github.com/Igorpcferreira/fitjourneyai", "Assistente de treino com IA no Telegram, com registro de medidas, gráficos e treinos gerados por IA, inclusive a partir de áudio. Clean Architecture e Strategy. Java, Spring Boot, PostgreSQL, Redis, n8n, OpenAI, Whisper e Docker."),
            ("proj", "Portfólio", "igordecastro.com.br/portfolio", "15 sites no ar, entre clientes e estudos autorais, com gravação de tela de cada um, incluindo cenas 3D em tempo real com Three.js e WebGL."),
        ]),
        ("Formação acadêmica", [
            ("job", "Bacharelado em Ciência da Computação", "Pontifícia Universidade Católica de Goiás", "2021 - 2026", "PUC Goiás | Goiânia, GO"),
            ("li", "TCC: FitJourneyAI, assistente de acompanhamento físico com IA no Telegram."),
            ("li", "Tutor acadêmico de programação e lógica em 2021/2. Participação na Olimpíada Brasileira de Informática e na Maratona SBC de Programação."),
        ]),
        ("Cursos", [
            ("p", "REST APIs do zero à AWS com Spring Boot 3, Java e Docker (2024); LGPD aplicada à gestão e à qualidade e ISO 9001 (2024); Domain-Driven Design: modelagem tática e patterns (2023); Autenticação e Keycloak (2023); Docker Swarm e Kubernetes (2023); TDD e Java: testes automatizados com JUnit (2022)."),
        ]),
        ("Idiomas", [("p", "Português: nativo. Inglês: avançado (C1).")]),
    ],
}

EN = {
    "lang": "en", "arquivo": "Igor_de_Castro_Resume_EN_2026.pdf",
    "titulo": "Resume - Igor de Castro - Mid-Level Full Stack Developer",
    "assunto": "Resume of Igor de Castro, Mid-Level Full Stack Developer (Java, Spring Boot, Angular, React)",
    "cargo": "Mid-Level Full Stack Developer",
    "foco": "Java, Spring Boot, Quarkus, Angular, React and legacy modernization",
    "local": "Goiânia, GO, Brazil (hybrid or remote)",
    "secoes": [
        ("Professional Summary", [
            ("p", "Mid-Level Full Stack Developer with over four years of experience in technology, working continuously in software development since 2022. At Minsait, an Indra Group company, builds and modernizes large-scale enterprise systems for the public sector in healthcare, traffic and defense, using Java, Spring Boot, Quarkus, Angular, Vue, PostgreSQL and Oracle. Experienced in migrating legacy systems to current versions of Angular, Java and Spring Boot without losing business rules. Co-founder of Kyber, a studio for websites, automation and AI, and author of open source apps with 959 automated tests."),
        ]),
        ("Technical Skills", [
            ("k", "Backend", "Java 11/17/21/25, Spring Boot 2/3/4, Quarkus, REST APIs, JWT, JPA/Hibernate, Maven, MapStruct, JSF, Node.js, NestJS"),
            ("k", "Frontend", "Angular 16/17/21, AngularJS, React 19, Next.js 16, Vue, TypeScript, JavaScript, HTML/CSS, Tailwind, Three.js"),
            ("k", "Data and infrastructure", "PostgreSQL, Oracle, Microsoft SQL Server, MySQL, Redis, Flyway, Docker, Git, GitLab, Bitbucket, Jenkins, Bamboo"),
            ("k", "Quality and architecture", "SonarQube, JUnit, Vitest, Playwright, unit and E2E testing, Clean Architecture, DDD, Scrum"),
            ("k", "AI and automation", "OpenAI model integration, Whisper, n8n, assistants for websites and Telegram"),
        ]),
        ("Professional Experience", [
            ("job", "Mid-Level Full Stack Developer", "Minsait (Indra Group)", "Mar 2025 - Present", "Goiânia, GO, Brazil | Hybrid | Software factory"),
            ("li", "Development and maintenance of large-scale enterprise systems: technical analysis, estimation, implementation, testing, acceptance and support."),
            ("li", "APIs, business rules, validations, integrations and data access with Java, Spring Boot and Quarkus; interfaces with Angular, Vue and TypeScript."),
            ("li", "Migration of legacy frontend and backend to current versions of Angular, Java and Spring Boot, preserving existing business rules."),
            ("li", "Creation and optimization of SQL queries in PostgreSQL and Oracle, focused on consistency, traceability and performance."),
            ("li", "Static code analysis with SonarQube and agile routine with analysts, QA, architects, DBAs and technical managers."),
            ("sub", "Projects at Minsait"),
            ("proj", "SCMS, Goiás State Department of Health", "Oct 2026 - Present", "Management of healthcare court orders, from the lawsuit to the purchase order, stock and dispensing of the medicine. Work on the new and the legacy versions in parallel. Angular, Java, Spring Boot and JSF."),
            ("proj", "SINAVISA, Goiás State Department of Health", "Oct 2026 - Present", "Health surveillance system: applications, inspections, architectural project review, fines and inspection reports. Java, Spring Boot, JSF and PostgreSQL."),
            ("proj", "Modernization of an enterprise system for the defense sector", "Sep 2025 - Aug 2026", "Enhancement and support on the previous architecture and, from April 2026, migration to a current architecture, with REST APIs and JWT. Java, Spring Boot, Angular and Oracle."),
            ("proj", "SRIE, Goiás State Department of Health", "Dec 2025 - Feb 2026", "Immunobiological products for people with special conditions. Java, Spring Boot, AngularJS and PostgreSQL."),
            ("proj", "SIDOAR, Goiás State Department of Health", "Apr 2025 - Sep 2025", "Organ donation and recipient evaluation. Java, Spring Boot, AngularJS and PostgreSQL."),
            ("proj", "BATEU (Citizen and Police), CELEPAR", "May 2025 - Jun 2025", "State registry of traffic accidents in Paraná. Java, Quarkus, Vue and PostgreSQL."),
            ("proj", "SISESG, Goiás State Department of Health", "Mar 2025 - Apr 2025", "Health School system. Java, Spring Boot, AngularJS and PostgreSQL."),
            ("job", "Co-founder and Full Stack Developer", "Kyber", "2026 - Present", "Studio for websites, automation and AI | somoskyber.com.br"),
            ("li", "Responsible from the first client conversation to launch: scope, proposal, development, delivery and relationship."),
            ("li", "Live websites for clients in dentistry, a professional association, a barbershop and photography, with Next.js, React, Astro and WordPress."),
            ("li", "Custom WordPress theme and plugin, news dashboard and an AI assistant that answers with the information on the client's website."),
            ("job", "Junior Full Stack Developer", "DocNix", "Apr 2024 - Mar 2025", ""),
            ("job2", "Full Stack Developer Trainee", "DocNix", "Jun 2023 - Apr 2024"),
            ("job2", "Full Stack Developer Intern", "DocNix", "Aug 2022 - Jun 2023", "Goiânia, GO, Brazil | Hybrid | Integrated quality management platform"),
            ("li", "Two internal promotions, from Intern to Trainee and to Junior, with growing autonomy on more complex work."),
            ("li", "APIs, business rules, data processing, communication between modules and reusable components with Java, Spring Boot, AngularJS and Angular."),
            ("li", "SQL queries in PostgreSQL, Oracle and MySQL, and resolution of real customer incidents in staging and production."),
            ("li", "Contribution to software architecture, Docker environments and agile ceremonies."),
            ("job", "Technical Support", "Fundação Jaime Câmara", "Apr 2022 - Jul 2022", "Goiânia, GO, Brazil | On-site"),
            ("li", "System installation and configuration, preventive maintenance, hardware and software diagnostics and remote support."),
        ]),
        ("Personal Projects", [
            ("proj", "Compressify", "compressify-free.vercel.app", "Batch image compression and conversion, offline and entirely in the browser, with Web Workers and WebAssembly. 504 automated tests (389 unit and integration, 115 E2E). Lighthouse 95 for performance and 100 for accessibility, best practices and SEO. Next.js, React, TypeScript, Vitest and Playwright."),
            ("proj", "QR Code Studio", "qr-code-studio-free.vercel.app", "Vector generator with nine content types, Pix payments, SVG, PDF and PNG export, batch generation from CSV and automatic reading of each code before export. 455 automated tests (369 unit and integration, 86 E2E). Next.js, TypeScript, pdf-lib and jsQR."),
            ("proj", "FitJourneyAI (Bachelor's Thesis)", "github.com/Igorpcferreira/fitjourneyai", "AI workout assistant on Telegram, with body measurement tracking, charts and AI-generated workouts, including from audio. Clean Architecture and Strategy. Java, Spring Boot, PostgreSQL, Redis, n8n, OpenAI, Whisper and Docker."),
            ("proj", "Portfolio", "igordecastro.com.br/portfolio", "15 live websites, client work and personal studies, with a screen recording of each one, including real-time 3D scenes with Three.js and WebGL."),
        ]),
        ("Education", [
            ("job", "Bachelor of Science in Computer Science", "Pontifical Catholic University of Goiás", "2021 - 2026", "PUC Goiás | Goiânia, GO, Brazil"),
            ("li", "Bachelor's Thesis: FitJourneyAI, an AI-powered fitness tracking assistant on Telegram."),
            ("li", "Academic tutor in programming and logic in the second half of 2021. Took part in the Brazilian Informatics Olympiad and the SBC Programming Marathon."),
        ]),
        ("Courses", [
            ("p", "REST APIs from zero to AWS with Spring Boot 3, Java and Docker (2024); Brazilian Data Protection Law (LGPD) applied to management and quality and ISO 9001 (2024); Domain-Driven Design: tactical modeling and patterns (2023); Authentication and Keycloak (2023); Docker Swarm and Kubernetes (2023); TDD and Java: automated testing with JUnit (2022)."),
        ]),
        ("Languages", [("p", "Portuguese: native. English: advanced (C1).")]),
    ],
}

CSS = """
@page { size: A4; margin: 12mm 15mm 11mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font: 400 9.3pt/1.35 Archivo; color: #1b211d; font-variant-ligatures: none; font-kerning: normal; }
a { color: inherit; text-decoration: none; }
h1 { font-weight: 800; font-size: 27pt; line-height: 1; color: #0c120e; }
.cargo { margin-top: 5pt; font-weight: 700; font-size: 12.5pt; line-height: 1.2; color: #0d6b33; }
.foco { margin-top: 1pt; font-size: 10pt; }
.contato { margin-top: 6pt; }
h2 { margin: 10.5pt 0 4.5pt; padding-bottom: 2.5pt; font-weight: 800; font-size: 12pt; line-height: 1.15; color: #0d6b33; border-bottom: 1.1pt solid #0d6b33; break-after: avoid; }
h3, .linha { display: flex; justify-content: space-between; gap: 14pt; font-size: 10.2pt; line-height: 1.3; font-weight: 400; break-after: avoid; }
h3 { margin-top: 7pt; }
h2 + h3 { margin-top: 0; }
h3 + h3 { margin-top: 1pt; }
h3 strong { font-weight: 700; color: #0c120e; }
h3 .data, .linha .data { flex: none; font-size: 9.35pt; }
.onde { color: #49524c; break-after: avoid; }
h4 { margin: 6pt 0 1pt; font-weight: 700; font-size: 10.2pt; color: #0c120e; break-after: avoid; }
/* Nada de position aqui: elemento posicionado é pintado depois do resto, e o leitor de PDF segue a ordem da pintura. */
ul { margin-top: 2pt; padding-left: 9pt; list-style: "•  "; }
li { margin-top: 1.2pt; break-inside: avoid; }
li::marker { color: #0d6b33; }
.proj { margin-top: 4pt; break-inside: avoid; }
.proj .linha strong { font-weight: 700; color: #0c120e; }
.proj .linha { font-size: 9.35pt; }
h2 + .proj { margin-top: 0; }
p { orphans: 3; widows: 3; }
b { font-weight: 700; color: #0c120e; }
"""


def fonte():
    faces = []
    for peso in (400, 700, 800):
        dado = base64.b64encode((AQUI / f"archivo-{peso}.ttf").read_bytes()).decode()
        faces.append(f'@font-face{{font-family:Archivo;font-weight:{peso};src:url(data:font/ttf;base64,{dado})}}')
    return "".join(faces)


def link(texto):
    return f'<a href="https://{texto}">{texto}</a>'


def monta(c):
    e = html.escape
    o, aberta = [], False
    for titulo, itens in c["secoes"]:
        o.append(f"<h2>{e(titulo)}</h2>")
        for tipo, *v in itens:
            if aberta and tipo != "li":
                o.append("</ul>")
                aberta = False
            if tipo == "li":
                if not aberta:
                    o.append("<ul>")
                    aberta = True
                o.append(f"<li>{e(v[0])}</li>")
            elif tipo == "p":
                o.append(f"<p>{e(v[0])}</p>")
            elif tipo == "k":
                o.append(f"<p><b>{e(v[0])}:</b> {e(v[1])}</p>")
            elif tipo == "sub":
                o.append(f"<h4>{e(v[0])}</h4>")
            elif tipo in ("job", "job2"):
                o.append(f'<h3><span><strong>{e(v[0])}</strong> | {e(v[1])}</span> <span class="data">{e(v[2])}</span></h3>')
                if v[3:] and v[3]:
                    o.append(f'<p class="onde">{e(v[3])}</p>')
            elif tipo == "proj":
                ponta = link(v[1]) if "." in v[1] else e(v[1])
                o.append(f'<div class="proj"><p class="linha"><strong>{e(v[0])}</strong> <span class="data">{ponta}</span></p><p>{e(v[2])}</p></div>')
        if aberta:
            o.append("</ul>")
            aberta = False
    return f"""<!doctype html><html lang="{c['lang']}"><head><meta charset="utf-8"><title>{e(c['titulo'])}</title>
<style>{fonte()}{CSS}</style></head><body>
<h1>Igor de Castro</h1>
<p class="cargo">{e(c['cargo'])}</p>
<p class="foco">{e(c['foco'])}</p>
<p class="contato">{e(c['local'])} | <a href="tel:+5562983008852">{FONE}</a> | <a href="mailto:{EMAIL}">{EMAIL}</a><br>
{link('linkedin.com/in/igor-cferreira')} | {link('github.com/Igorpcferreira')} | {link('igordecastro.com.br')}</p>
{''.join(o)}</body></html>"""


def main():
    import pypdf

    navegador = sys.argv[1] if len(sys.argv) > 1 else None
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=navegador, args=["--headless=new"] if navegador else [])
        for c in (PT, EN):
            g = b.new_page()
            g.set_content(monta(c))
            g.evaluate("document.fonts.ready")
            bruto = pathlib.Path(tempfile.gettempdir()) / c["arquivo"]
            g.pdf(path=str(bruto), prefer_css_page_size=True, print_background=True, tagged=True, outline=True)
            w = pypdf.PdfWriter(clone_from=str(bruto))
            w.add_metadata({"/Title": c["titulo"], "/Author": "Igor de Castro", "/Subject": c["assunto"]})
            w.write(str(PUBLIC / c["arquivo"]))
            bruto.unlink()
            print(c["arquivo"], len(w.pages), "páginas")
        b.close()


if __name__ == "__main__":
    main()
