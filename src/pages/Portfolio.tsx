import { Link } from 'react-router-dom'
import { TitanIdentity } from '../components/TitanIdentity'

export function PortfolioPage() {
  return (
    <main className="showcase">
      <section className="section page-intro">
        <div className="container">
          <p className="kicker">Portfólio da 1way</p>
          <h1>Produtos para diferentes desafios.</h1>
          <p className="section-lead">
            Currículos, aprendizagem de inglês, atendimento e decisões baseadas em evidências.
            Conheça os projetos da startup e o estágio de cada solução.
          </p>
        </div>
      </section>
      <section className="section" aria-labelledby="portfolio-titulo">
        <div className="container">
          <h2 id="portfolio-titulo">O que estamos construindo e colocando no mundo.</h2>
          <div className="portfolio-grid">
            <article className="portfolio-card" aria-labelledby="cvlivre-titulo">
              <div className="portfolio-brand">
                <img src="/images/cvlivre-logo.svg" alt="CVLivre" width="340" height="72" />
              </div>
              <span className="badge implementado">Disponível online</span>
              <h3 id="cvlivre-titulo">CVLIVRE</h3>
              <p className="tagline">Currículos e apresentação profissional</p>
              <p>
                Plataforma para criar e editar currículos online, com modelos profissionais e
                exportação em PDF ou Word. Um caminho para organizar a trajetória profissional e
                preparar a apresentação para oportunidades de trabalho.
              </p>
              <p className="scope-note">Site ativo, com acesso público disponível.</p>
              <a
                className="button"
                href="https://cvlivre.com.br/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Acessar CVLIVRE (nova aba)
              </a>
            </article>
            <article className="portfolio-card" aria-labelledby="fila-titulo">
              <div className="portfolio-brand">
                <img
                  className="queue-product-logo"
                  src="/images/1way-fila-logo.png"
                  alt="1way — fila digital"
                  width="512"
                  height="512"
                />
              </div>
              <span className="badge em-desenvolvimento">Em desenvolvimento</span>
              <h3 id="fila-titulo">1way — fila digital</h3>
              <p className="tagline">Chamadas e acompanhamento em tempo real</p>
              <p>
                Aplicação de fila digital para restaurantes, cafeterias, lojas e pontos de retirada.
                A proposta é organizar as chamadas e permitir acompanhar o atendimento em tempo
                real, com suporte a português e espanhol.
              </p>
              <p className="portfolio-date">
                <strong>Conclusão prevista:</strong> até o fim de dezembro de 2026.
              </p>
              <p className="scope-note">
                Meta de desenvolvimento, sujeita à conclusão das etapas e validações. Ainda sem
                acesso público de produção divulgado.
              </p>
              <Link className="text-link" to="/sobre#contato">
                Saber mais sobre a fila digital
              </Link>
            </article>
            <article className="portfolio-card" aria-labelledby="english-titulo">
              <div className="portfolio-brand portfolio-english-brand">
                <svg
                  viewBox="0 350 1254 560"
                  role="img"
                  aria-label="1Way English"
                  className="english-logo"
                >
                  <image href="/images/1way-english-logo.png" width="1254" height="1254" />
                </svg>
              </div>
              <span className="badge iniciado">Em validação</span>
              <h3 id="english-titulo">1Way English</h3>
              <p className="tagline">Inglês em conversas naturais, como entre amigos</p>
              <p>
                A proposta é praticar inglês em conversas que se aproximam de um bate-papo real:
                falar sobre o dia, compartilhar interesses, fazer perguntas e desenvolver o assunto,
                como em uma conversa entre amigos. Personagens virtuais com inteligência artificial
                atuam como professores e parceiros de conversa, por voz ou texto, com adaptação ao
                nível escolhido pelo estudante.
              </p>
              <p>
                Um espaço para experimentar o idioma e ganhar confiança ao se expressar, com apoio
                para entender e se fazer entender ao longo da conversa.
              </p>
              <p className="portfolio-date">
                <strong>Próximas etapas:</strong> ajustes a partir da validação e preparação para
                distribuição.
              </p>
              <p className="scope-note">
                Aplicativo em processo de validação. A distribuição pública será uma etapa
                posterior; ainda não há link de download divulgado aqui.
              </p>
              <Link className="text-link" to="/sobre#contato">
                Saber mais sobre o 1Way English
              </Link>
            </article>
            <article className="portfolio-card" aria-labelledby="portfolio-titan-titulo">
              <div className="portfolio-brand">
                <TitanIdentity name="Plataforma" />
              </div>
              <span className="badge iniciado">Núcleo implementado · verticais em evolução</span>
              <h3 id="portfolio-titan-titulo">Plataforma Titan</h3>
              <p className="tagline">Confiança para apoiar decisões</p>
              <p>
                Evidências, histórico e regras conectados para explicar decisões. O Titan Core é a
                base comum; Livestock e Asset levam essa estrutura a cadeias e ativos com
                necessidades específicas.
              </p>
              <p className="scope-note">
                Core implementado e validado localmente. Livestock em desenvolvimento; Asset
                iniciado, com evolução em pausa.
              </p>
              <Link className="button secondary" to="/verticais">
                Conhecer o ecossistema Titan
              </Link>
            </article>
          </div>
          <p className="scope-note">
            A 1way é a startup que reúne este portfólio. “1way — fila digital” identifica a
            aplicação de atendimento; Titan é a família de soluções de confiança.
          </p>
        </div>
      </section>
      <section className="section alt">
        <div className="container home-about">
          <div>
            <h2>Quer conhecer melhor um dos projetos?</h2>
            <p>
              Converse com a 1way sobre o produto, seu estágio atual e possibilidades de
              colaboração.
            </p>
          </div>
          <Link className="button" to="/sobre#contato">
            Falar com a 1way
          </Link>
        </div>
      </section>
    </main>
  )
}
