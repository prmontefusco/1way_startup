import { company, formatAddress } from '../config/company'
import { products, STATUS_LABELS } from '../config/products'

export function Home() {
  const [core, ...modules] = products
  return (
    <main>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">1way</p>
          <h1>Uma base. Vários setores.</h1>
          <p className="lead">
            A 1way desenvolve o Titan: uma família de softwares construída sobre uma base comum, o{' '}
            <strong>Titan Core</strong>.
          </p>
          <div className="hero-actions">
            <a className="button" href="#produtos">
              Conhecer os produtos
            </a>
            <a className="button secondary" href="#contato">
              Falar com a 1way
            </a>
          </div>
        </div>
      </section>

      <section id="produtos" className="section" aria-labelledby="produtos-titulo">
        <div className="container">
          <h2 id="produtos-titulo">Os softwares do Titan</h2>
          <p className="section-lead">
            O Titan Core é a base; cada módulo atende a um setor e todos compartilham o mesmo núcleo.
          </p>

          <div className="foundation card" data-status={core.status}>
            <div className="card-head">
              <h3>{core.name}</h3>
              <span className={`badge ${core.status}`}>{STATUS_LABELS[core.status]}</span>
            </div>
            <p className="tagline">{core.tagline}</p>
            <p>{core.description}</p>
          </div>

          <ul className="product-grid">
            {modules.map((product) => (
              <li key={product.id} className="card" data-status={product.status}>
                <div className="card-head">
                  <h3>{product.name}</h3>
                  <span className={`badge ${product.status}`}>{STATUS_LABELS[product.status]}</span>
                </div>
                <p className="tagline">{product.tagline}</p>
                <p>{product.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="sobre" className="section alt" aria-labelledby="sobre-titulo">
        <div className="container narrow-text">
          <h2 id="sobre-titulo">Sobre a 1way</h2>
          <p>
            A 1way é a startup proprietária do Titan. Começamos pela pecuária, com o Titan
            Livestock, e vamos levar a mesma base, o Titan Core, a outros setores: ativos,
            mineração e floresta.
          </p>
          <p>
            Como todos os módulos nascem do mesmo núcleo, identidade, regras e trilha de auditoria
            são desenvolvidas uma vez e valem para todos.
          </p>
        </div>
      </section>

      <section id="contato" className="section" aria-labelledby="contato-titulo">
        <div className="container narrow-text">
          <h2 id="contato-titulo">Contato</h2>
          <dl className="contact">
            <dt>Responsável</dt>
            <dd>{company.owner}</dd>
            <dt>E-mail</dt>
            <dd>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </dd>
            <dt>Telefone</dt>
            <dd>
              <a href={company.phoneHref}>{company.phone}</a>
            </dd>
            <dt>Endereço</dt>
            <dd>
              <address>{formatAddress()}</address>
            </dd>
          </dl>
        </div>
      </section>
    </main>
  )
}
