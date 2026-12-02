import { Link } from 'react-router-dom'
import { BrandLogo } from '../components/BrandLogo'

export function Home() {
  return (
    <main className="showcase">
      <section className="hero platform-hero">
        <div className="container platform-hero-grid">
          <div>
            <p className="eyebrow">1way · Plataforma Titan</p>
            <h1>
              Uma via comum.
              <br />
              <em>Decisões com confiança.</em>
            </h1>
            <p className="lead">
              O Titan vai além da rastreabilidade. Conecta evidências, histórico e regras para
              apoiar decisões explicáveis e auditáveis, começando pela cadeia da carne.
            </p>
            <div className="hero-actions">
              <Link className="button" to="/livestock">
                Conhecer o Livestock
              </Link>
              <Link className="button secondary" to="/titan-core">
                Explorar o Titan Core
              </Link>
            </div>
          </div>
          <div
            className="brand-architecture"
            aria-label="Relação entre 1way, Titan Core e verticais"
          >
            <span className="architecture-label">A empresa e a visão</span>
            <BrandLogo className="architecture-logo" onDark />
            <p>Uma via comum para conectar evidências e decisões.</p>
            <div className="architecture-core">
              <span>A base tecnológica</span>
              <strong>Titan Core</strong>
              <small>Núcleo implementado e validado localmente</small>
            </div>
            <div className="architecture-vertical">
              <strong>Titan Livestock</strong>
              <span>Primeira aplicação · em desenvolvimento</span>
            </div>
            <Link to="/verticais">Outras cadeias e possibilidades</Link>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="explorar-titulo">
        <div className="container">
          <p className="kicker">Conheça o projeto no seu ritmo</p>
          <h2 id="explorar-titulo">Uma base de confiança. Aplicações com propósito.</h2>
          <div className="home-paths">
            <article>
              <p className="kicker">A base</p>
              <h3>Titan Core</h3>
              <p>
                Evidências, políticas, decisões e dossiês reunidos em uma estrutura comum, com
                histórico e responsabilidades preservados.
              </p>
              <Link className="text-link" to="/titan-core">
                Como o Core funciona
              </Link>
            </article>
            <article className="home-livestock">
              <img
                src="/images/titan-livestock.webp"
                alt="Rebanho bovino em paisagem rural, imagem ilustrativa"
                width="2816"
                height="1536"
              />
              <div>
                <p className="kicker">O foco atual</p>
                <h3>Titan Livestock</h3>
                <p>
                  Origem, sanidade e elegibilidade por mercado. Explore o problema, a solução e uma
                  demonstração de decisão.
                </p>
                <Link className="text-link" to="/livestock">
                  Explorar a primeira vertical
                </Link>
              </div>
            </article>
            <article>
              <p className="kicker">As possibilidades</p>
              <h3>Um ecossistema de verticais</h3>
              <p>
                Asset, Mining e Woods, além de possibilidades como açaí, café e outras cadeias que
                precisam demonstrar sua trajetória.
              </p>
              <Link className="text-link" to="/verticais">
                Conhecer as verticais
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="section portfolio-summary" aria-labelledby="portfolio-resumo-titulo">
        <div className="container home-about">
          <div>
            <p className="kicker">Além do Titan</p>
            <h2 id="portfolio-resumo-titulo">Conheça também o portfólio da 1way.</h2>
            <p>
              <strong>CVLIVRE:</strong> plataforma de currículos já disponível online.{' '}
              <strong>1way — fila digital:</strong> aplicação de atendimento em desenvolvimento, com
              conclusão prevista para o fim de dezembro de 2026. <strong>1Way English:</strong>{' '}
              aplicativo de prática de inglês em validação, com ajustes e distribuição como próximas
              etapas.
            </p>
          </div>
          <Link className="button secondary" to="/portfolio">
            Explorar o portfólio
          </Link>
        </div>
      </section>
      <section className="section alt">
        <div className="container home-about">
          <div>
            <p className="kicker">Sobre a 1way</p>
            <h2>Uma visão que começou no agro e pode conectar muitas cadeias.</h2>
            <p>
              Projeto concebido em fevereiro de 2026, com desenvolvimento iniciado aproximadamente
              em maio. Conheça a trajetória, o estágio atual e a proposta de impacto.
            </p>
          </div>
          <Link className="button secondary" to="/sobre">
            Nossa história e contato
          </Link>
        </div>
      </section>
    </main>
  )
}
