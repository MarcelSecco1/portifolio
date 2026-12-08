import { Header } from "@/app/components/header";
import { BinaryErrorPanel } from "@/app/components/binary-error-panel";
import { ImpactCharts } from "@/app/components/impact-charts";
import { RevealObserver } from "@/app/components/reveal-observer";
import { TechnologyLogos } from "@/app/components/technology-logos";

const profileUrl = "https://www.linkedin.com/in/marcel-secco-658081266/";

const featuredProjects = [
  {
    category: "Integração com diretórios",
    title: "ActiveNet Directory Sync",
    description:
      "Agente Windows em Go que consulta grupos do Active Directory via LDAP ou LDAPS e envia snapshots ao Lumiun DNS.",
    technologies: "Go · Windows · LDAP/LDAPS",
  },
  {
    category: "Segurança de endpoint",
    title: "ActiveNet Agent",
    description:
      "Agente de segurança DNS para Windows, com serviços escritos em Go.",
    technologies: "Go · Windows · DNS",
  },
  {
    category: "Decisão de rede",
    title: "Decision Service",
    description:
      "Executado ao lado do PowerDNS Recursor, mantém em memória policies, listas, Custom DNS e contexto de sites e dispositivos, atualizados pelo binlog ROW da réplica. Snapshots permitem retomar o estado após reinícios. O desafio de alta complexidade é aplicar mudanças na ordem correta, preservar a precedência das regras e isolar dados por cliente sem colocar o MySQL no caminho da decisão DNS.",
    complexity: "Complexidade alta",
    technologies: "Go · MySQL · DNS",
  },
  {
    category: "Processamento de eventos",
    title: "Log Worker",
    description:
      "Consome logs do RabbitMQ, faz parsing e classificação com workers Go e grava lotes no ClickHouse, separado do caminho de consultas DNS. A alta complexidade está em equilibrar paralelismo, buffers e limite de inserts: há backpressure, retries curtos sob pressão de memória e drenagem de lotes no encerramento. Workers, tamanho dos lotes e concorrência são configuráveis.",
    complexity: "Complexidade alta",
    technologies: "Go · RabbitMQ · ClickHouse",
  },
];

const otherProjects = [
  {
    title: "DNSQueryPulse",
    description:
      "CLI multiplataforma para consultar registros, comparar resolvers, monitorar disponibilidade e executar benchmarks DNS.",
    technologies: "Go · DNS · CLI",
    href: "https://github.com/MarcelSecco1/dnsquerypulse",
    linkLabel: "Ver no GitHub",
  },
  {
    title: "AcademyTeam",
    description:
      "Plataforma colaborativa de cursos gratuitos criada em um projeto de extensão do IFSP.",
    technologies: "Laravel · Livewire · Filament",
    href: "https://github.com/academyteamoficial/academyteam",
    linkLabel: "Ver no GitHub",
  },
  {
    title: "URL Shortener",
    description:
      "Encurtador de URLs com estatísticas de cliques e armazenamento em Redis.",
    technologies: "Laravel · Redis · Docker",
    href: "https://github.com/MarcelSecco1/url-shortener-laravel",
    linkLabel: "Ver no GitHub",
  },
  {
    title: "Mezun",
    description:
      "Aplicação que organiza dados de currículo e gera um PDF a partir do modelo escolhido.",
    technologies: "Laravel · MySQL · Redis",
    href: "https://github.com/MarcelSecco1/Mezun-PHP",
    linkLabel: "Ver no GitHub",
  },
  {
    title: "E-commerce em Laravel",
    description:
      "Loja com painel administrativo, cupons configuráveis e integração de pagamento em ambiente sandbox.",
    technologies: "Laravel · Livewire · Filament",
    href: "https://github.com/MarcelSecco1/e-commerce-in-laravel",
    linkLabel: "Ver no GitHub",
  },
  {
    title: "CRUD com Inertia e React",
    description:
      "Projeto de CRUD com Laravel no backend e componentes React integrados por Inertia.",
    technologies: "Laravel · Inertia · React",
    href: "https://github.com/MarcelSecco1/crud-inertia-react",
    linkLabel: "Ver no GitHub",
  },
  {
    title: "Carrinho em Livewire",
    description:
      "Carrinho de produtos feito com Laravel e Livewire, com os dados persistidos em banco.",
    technologies: "Laravel · Livewire",
    href: "https://github.com/MarcelSecco1/cart-in-livewire",
    linkLabel: "Ver no GitHub",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3.5 10h12m-4.5-4.5 4.5 4.5-4.5 4.5" />
    </svg>
  );
}

function ExternalArrow() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M6 14 14 6M7 6h7v7" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <RevealObserver />

      <main id="conteudo">
        <section className="hero page-width" id="inicio" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-enter hero-enter-1">Desenvolvedor full-stack · Lumiun</p>
            <h1 className="hero-enter hero-enter-2" id="hero-title">
              Oi, eu sou <span className="hero-name">Marcel Secco.</span>
            </h1>
            <p className="hero-description hero-enter hero-enter-3">
              Trabalho com software, infraestrutura e sistemas ligados a DNS. Aqui compartilho um pouco da minha trajetória e dos projetos de que fiz parte.
            </p>
            <div className="hero-actions hero-enter hero-enter-4">
              <a className="button button-primary" href="#sobre">
                Sobre mim <ArrowIcon />
              </a>
              <a className="text-link" href="#projetos">
                Ver projetos <ArrowIcon />
              </a>
            </div>
            <p className="hero-meta hero-enter hero-enter-4">Go · PHP · Laravel · Active Directory · DNS</p>
          </div>
          <BinaryErrorPanel />
        </section>

        <section className="about-section" id="sobre" aria-labelledby="about-title">
          <div className="about-inner page-width">
            <div className="about-heading" data-reveal>
              <p className="eyebrow">Sobre mim</p>
              <h2 id="about-title">Gosto de entender sistemas e quem usa software.</h2>
            </div>
            <div className="about-copy" data-reveal>
              <p>
                Comecei a programar em 2018 com Java. Desde então, passei por Go, PHP, Laravel e Livewire, trabalhando com microsserviços, aplicações Windows e soluções relacionadas a DNS.
              </p>
              <p>
                Trabalho na Lumiun, sou formado pelo IFSP e atualmente curso Sistemas de Informação. Gosto de combinar backends robustos com interfaces claras e construir em colaboração com outras pessoas.
              </p>
              <div className="about-facts" aria-label="Informações sobre minha trajetória">
                <div data-reveal>
                  <span>Primeiro código</span>
                  <strong>2018 · Java</strong>
                </div>
                <div data-reveal>
                  <span>Formação</span>
                  <strong>IFSP · Sistemas de Informação</strong>
                </div>
                <div data-reveal>
                  <span>Onde estou</span>
                  <strong>Votuporanga, SP · Lumiun</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ImpactCharts />

        <section className="section page-width" id="projetos" aria-labelledby="projects-title">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">Projetos</p>
              <h2 id="projects-title">Um pouco do que construí e aprendi</h2>
            </div>
            <p className="section-intro">
              Experiências com serviços, agentes Windows, ferramentas e projetos de educação.
            </p>
          </div>

          <div className="project-grid">
            {featuredProjects.map((project) => (
              <article className="project-card" key={project.title} data-reveal>
                <div className="project-card-top">
                  <span className="project-category">{project.category}</span>
                  {"complexity" in project && (
                    <span className="project-complexity">{project.complexity}</span>
                  )}
                </div>
                <div className="project-card-copy">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <p className="project-technologies">{project.technologies}</p>
              </article>
            ))}
          </div>

          <h3 className="project-list-heading" data-reveal>Outros projetos</h3>
          <div className="project-list">
            {otherProjects.map((project) => (
              <article className="project-row" key={project.title} data-reveal>
                <div className="project-row-main">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <p className="project-technologies">{project.technologies}</p>
                <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
                  <span>{project.linkLabel}</span>
                  <ExternalArrow />
                </a>
              </article>
            ))}
          </div>
        </section>

        <TechnologyLogos />

        <footer className="site-footer page-width" id="contato">
          <div className="footer-copy" data-reveal>
            <p className="eyebrow">Contato</p>
            <h2>Obrigado por chegar até aqui.</h2>
            <p>Se quiser conhecer mais da minha trajetória, estou no LinkedIn.</p>
          </div>
          <a className="button button-primary footer-button" href={profileUrl} target="_blank" rel="noreferrer">
            Abrir LinkedIn <ExternalArrow />
          </a>
          <div className="footer-bottom">
            <a className="brand footer-brand" href="#inicio">
              <span className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 28 28" fill="none">
                  <path d="M4 21V7h5l5 7 5-7h5v14" />
                  <path d="M4 21h6m8 0h6" />
                </svg>
              </span>
              <span>Marcel Secco</span>
            </a>
            <p>Sobre mim e meu trabalho · <a href={profileUrl} target="_blank" rel="noreferrer">LinkedIn</a></p>
            <span>Feito com Next.js</span>
          </div>
        </footer>
      </main>
    </>
  );
}
