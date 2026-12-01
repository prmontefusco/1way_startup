import { Link } from 'react-router-dom'
import { TitanIdentity } from '../components/TitanIdentity'

const capabilities = [
  [
    'Ativos e configurações',
    'Cadastro de veículos e ativos técnicos, com contexto de configuração e histórico para situar cada intervenção.',
  ],
  [
    'Peças e aplicabilidade',
    'Relações entre peças e configurações, com versões e referências para fundamentar a compatibilidade declarada.',
  ],
  [
    'Estoque e reservas',
    'Posições de estoque, disponibilidade, reservas e alocações de material vinculadas à execução da manutenção.',
  ],
  [
    'Ordens de serviço',
    'Registro das necessidades de manutenção, demandas de material e condições que afetam a execução.',
  ],
  [
    'Contratos de sustentação',
    'Versões de contratos e regras de cobertura para avaliar o direito a peças e serviços no contexto de cada operação.',
  ],
  [
    'Evidências e histórico',
    'Uso da base Titan Core para relacionar fatos, responsabilidades e registros que sustentam respostas operacionais.',
  ],
]

export function AssetPage() {
  return (
    <main className="showcase">
      <section className="hero asset-hero" aria-labelledby="asset-titulo">
        <div className="container asset-hero-grid">
          <div>
            <Link className="asset-back" to="/verticais">
              Ecossistema Titan
            </Link>
            <p className="eyebrow">Aeroespacial · veículos militares · montadoras</p>
            <h1 id="asset-titulo">Titan Asset</h1>
            <p className="asset-statement">
              Cada ativo tem uma história.
              <br />
              <em>Cada intervenção precisa de contexto.</em>
            </p>
            <p className="lead">
              Uma vertical de confiança para ativos técnicos complexos. Aeroespacial, veículos
              militares e montadoras são setores de aplicação propostos: conectar configurações,
              peças, manutenção e contratos para apoiar decisões com contexto e evidências.
            </p>
            <span className="badge iniciado">Desenvolvimento iniciado</span>
            <p className="hero-stage">
              Implementação técnica iniciada · evolução em pausa · sem oferta em produção
            </p>
            <div className="hero-actions">
              <a className="button" href="#asset-capacidades">
                Explorar as capacidades
              </a>
              <Link className="button secondary" to="/sobre#contato">
                Conversar sobre o Asset
              </Link>
            </div>
          </div>
          <div className="asset-brand-panel">
            <img
              src="/images/titan-emblem-transparent.png"
              alt="Emblema Titan: cabeça de carneiro facetada em metal escuro"
              width="1254"
              height="1254"
              fetchPriority="high"
            />
            <div>
              <strong>TITAN</strong>
              <span>ASSET</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="asset-problema">
        <div className="container split-intro">
          <div>
            <p className="kicker">O problema</p>
            <h2 id="asset-problema">Uma peça no estoque ainda precisa ser a peça certa.</h2>
          </div>
          <div>
            <p className="section-lead">
              Uma manutenção depende de mais do que localizar um componente. É preciso conhecer a
              configuração do ativo, a aplicabilidade da peça, sua disponibilidade real e a
              cobertura do contrato.
            </p>
            <p>
              Quando esses registros ficam separados, entender um bloqueio ou justificar uma escolha
              exige reconstruir o contexto em várias fontes. O Asset foi iniciado para conectar
              essas relações e tornar as respostas explicáveis.
            </p>
          </div>
        </div>
      </section>
      <section id="asset-setores" className="section alt" aria-labelledby="asset-setores-titulo">
        <div className="container">
          <p className="kicker">Onde essa estrutura pode fazer diferença</p>
          <h2 id="asset-setores-titulo">Ativos complexos. Decisões que exigem contexto.</h2>
          <p className="section-lead">
            O foco proposto está em operações nas quais a configuração muda, a peça precisa ter
            aplicação demonstrável e a manutenção depende de registros distribuídos entre equipes e
            fornecedores. Cada setor traz perguntas específicas para a mesma base de confiança.
          </p>
          <div className="asset-sector-grid">
            <article>
              <p className="kicker">Aeroespacial</p>
              <h3>A história do componente acompanha o ativo.</h3>
              <p>
                <strong>O desafio:</strong> relacionar identificação, procedência, configuração,
                intervenções e documentação de componentes ao longo de sua trajetória.
              </p>
              <p>
                <strong>A aplicação proposta:</strong> organizar essas evidências para apoiar
                engenharia, manutenção e análise documental, com histórico e versões preservados.
              </p>
              <p className="chain-question">
                Qual histórico sustenta a aplicação deste componente nesta configuração?
              </p>
            </article>
            <article>
              <p className="kicker">Veículos militares</p>
              <h3>Configuração, peças e sustentação na mesma análise.</h3>
              <p>
                <strong>O desafio:</strong> conciliar variantes de veículos, modificações, materiais
                disponíveis e obrigações de manutenção sob contratos de sustentação.
              </p>
              <p>
                <strong>A aplicação proposta:</strong> conectar o veículo à configuração, à
                aplicabilidade da peça, às reservas e à cobertura contratual para explicar bloqueios
                de manutenção.
              </p>
              <p className="chain-question">
                O que falta para executar este reparo e qual obrigação contratual se aplica?
              </p>
            </article>
            <article>
              <p className="kicker">Montadoras e fabricantes</p>
              <h3>A configuração entregue continua relevante no pós-venda.</h3>
              <p>
                <strong>O desafio:</strong> preservar a relação entre modelo, variante, número de
                série, substituições de peças e intervenções durante o ciclo de vida.
              </p>
              <p>
                <strong>A aplicação proposta:</strong> conectar engenharia, peças e manutenção para
                apoiar consultas de aplicabilidade e reconstruir o contexto de cada serviço.
              </p>
              <p className="chain-question">
                Esta peça é compatível com esta unidade, considerando as alterações já realizadas?
              </p>
            </article>
          </div>
          <p className="scope-note">
            São aplicações potenciais a validar com cada setor. A base iniciada cobre ativos, peças,
            estoque, manutenção e sustentação; requisitos específicos, integrações e eventuais
            certificações setoriais ainda precisam ser definidos e validados.
          </p>
          <Link className="text-link" to="/sobre#contato">
            Conversar sobre os desafios do seu setor
          </Link>
        </div>
      </section>
      <section
        id="asset-capacidades"
        className="section alt"
        aria-labelledby="asset-capacidades-titulo"
      >
        <div className="container">
          <p className="kicker">Base técnica já iniciada</p>
          <h2 id="asset-capacidades-titulo">Do ativo à execução da manutenção.</h2>
          <p className="section-lead">
            Os domínios abaixo já possuem implementação no projeto. A existência de código não
            significa que a experiência completa esteja pronta para uso em produção.
          </p>
          <div className="capability-grid">
            {capabilities.map(([title, description]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <p className="scope-note">
            O Asset ainda não dispõe de interface própria para a operação. Seu desenvolvimento
            permanece em pausa enquanto o Livestock concentra o trabalho ativo.
          </p>
        </div>
      </section>
      <section className="section" aria-labelledby="asset-exemplo">
        <div className="container demo-layout">
          <div>
            <p className="kicker">Apoio à decisão</p>
            <h2 id="asset-exemplo">“Podemos executar este reparo?”</h2>
            <p className="section-lead">
              A proposta é relacionar as condições da operação para que o responsável entenda a
              resposta e possa agir sobre as pendências.
            </p>
            <Link className="text-link" to="/titan-core">
              Conheça a estrutura do Titan Core
            </Link>
          </div>
          <div className="asset-scenario">
            <span className="demo-label">Jornada ilustrativa · não é uma consulta ao produto</span>
            <ol className="journey">
              <li>
                <strong>Identificar</strong>
                <span>Qual ativo, configuração e necessidade de manutenção?</span>
              </li>
              <li>
                <strong>Conferir</strong>
                <span>A peça é aplicável e existe material disponível?</span>
              </li>
              <li>
                <strong>Contextualizar</strong>
                <span>Qual contrato e versão cobrem esta operação?</span>
              </li>
              <li>
                <strong>Encaminhar</strong>
                <span>O que permite executar e quais bloqueios precisam ser resolvidos?</span>
              </li>
            </ol>
          </div>
        </div>
      </section>
      <section className="section core-section" aria-labelledby="asset-base">
        <div className="container split-intro">
          <div>
            <TitanIdentity name="Asset" className="titan-identity-on-dark" />
            <h2 id="asset-base">
              Conhecimento do setor.
              <br />
              Uma base comum de confiança.
            </h2>
          </div>
          <div>
            <p>
              O Asset acrescenta ao Titan o vocabulário dos ativos técnicos e da sustentação. O Core
              fornece a base comum de identidade, evidências, regras, decisões e auditoria.
            </p>
            <p>
              O público previsto inclui equipes de manutenção, planejamento, logística, engenharia e
              gestão de contratos. A experiência operacional e o valor comercial ainda precisam de
              validação com usuários reais.
            </p>
            <Link className="button" to="/sobre#contato">
              Falar com a 1way
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
