import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TitanIdentity } from '../components/TitanIdentity'
import { BrandLogo } from '../components/BrandLogo'
import { company, formatAddress } from '../config/company'
import { products, STATUS_LABELS } from '../config/products'

const applicationPossibilities = [
  [
    'Zona Franca de Manaus',
    'Relacionar mercadorias, movimentações, notas fiscais e documentos para reconstruir a trajetória de cada operação.',
  ],
  [
    'Direito e perícia',
    'Registrar a cadeia de custódia de evidências digitais, com origem, responsáveis e histórico de acesso e transferência.',
  ],
  [
    'Prontuários médicos',
    'Preservar autoria e histórico de alterações e acessos a registros clínicos, com permissões e proteção dos dados.',
  ],
  [
    'Gastos públicos',
    'Relacionar despesas de governos municipais, estaduais e federal a documentos, responsáveis e justificativas.',
  ],
  [
    'Licitações e contratos públicos',
    'Conectar etapas, propostas, decisões, entregas e pagamentos aos registros que os sustentam.',
  ],
  [
    'Logística e transporte',
    'Acompanhar transferências de custódia, recebimentos e ocorrências ao longo do percurso de uma carga.',
  ],
  [
    'Medicamentos e cadeia de frio',
    'Relacionar lotes, movimentações e registros de conservação às evidências disponíveis em cada etapa.',
  ],
  [
    'Energia e infraestrutura',
    'Organizar históricos de inspeção, manutenção e intervenções em equipamentos e instalações.',
  ],
  [
    'Construção e obras',
    'Vincular materiais, medições, entregas e alterações do projeto às evidências de execução.',
  ],
  [
    'Seguros e sinistros',
    'Reunir documentos, vistorias e acontecimentos para apoiar a análise e explicar decisões sobre um caso.',
  ],
  [
    'Certificações e auditorias',
    'Organizar requisitos, evidências e revisões para facilitar a conferência do que sustenta uma avaliação.',
  ],
  [
    'Pesquisa e laboratórios',
    'Registrar a trajetória de amostras, procedimentos e resultados, preservando autoria e histórico.',
  ],
]

const capabilities = [
  [
    'História do animal',
    'Propriedades, identificação individual, genealogia, movimentações e lotes conectados em uma trajetória rastreável.',
  ],
  [
    'Sanidade e carência',
    'Tratamentos, medicamentos, prescrições e períodos de carência para apoiar a avaliação sanitária.',
  ],
  [
    'Evidência territorial',
    'Geometria da propriedade e análises territoriais versionadas, com proveniência das fontes consultadas.',
  ],
  [
    'Elegibilidade por mercado',
    'Requisitos por destino, regras versionadas, razões do resultado e necessidade de revisão.',
  ],
  [
    'Transformação e recall',
    'Relações entre origem, abate e itens derivados para apoiar investigações e recolhimentos.',
  ],
  [
    'Dossiê verificável',
    'Evidências, regras e decisão reunidas em um pacote cuja integridade pode ser conferida por terceiros.',
  ],
]
const coreCapabilities = [
  [
    'Identidade e acesso',
    'Organizações, usuários, papéis e permissões com isolamento de dados entre organizações.',
  ],
  [
    'Evidências e origem',
    'Registros ligados às suas fontes, autores e momentos de ocorrência e conhecimento.',
  ],
  [
    'Regras e decisões',
    'Políticas versionadas, avaliações explicáveis e revisão humana com responsabilidades definidas.',
  ],
  [
    'Auditoria e integridade',
    'Histórico de eventos, correções vinculadas e mecanismos para detectar alterações nos registros.',
  ],
]
const scenarios = [
  {
    label: 'Evidência completa',
    status: 'Elegível no cenário',
    tone: 'positive',
    reason: 'Os registros apresentados atendem aos requisitos da política de demonstração.',
    evidence: 'Origem documentada · carência encerrada · análise territorial disponível',
  },
  {
    label: 'Documento ausente',
    status: 'Indeterminado',
    tone: 'pending',
    reason:
      'A evidência de origem está incompleta. A lacuna fica explícita e o caso segue para revisão.',
    evidence: 'Origem incompleta · carência encerrada · análise territorial disponível',
  },
  {
    label: 'Carência em curso',
    status: 'Não elegível no cenário',
    tone: 'negative',
    reason:
      'O tratamento registrado ainda está dentro do período de carência definido na regra de demonstração.',
    evidence: 'Origem documentada · carência em curso · análise territorial disponível',
  },
]
function DecisionDemo() {
  const [selected, setSelected] = useState(0)
  const scenario = scenarios[selected]
  return (
    <div className="decision-demo">
      <div className="demo-heading">
        <strong>Explore uma decisão</strong>
        <span className="demo-label">Exemplo ilustrativo</span>
      </div>
      <p>O que muda quando a evidência muda?</p>
      <div className="scenario-controls" aria-label="Cenário de demonstração">
        {scenarios.map((item, index) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="decision-result" aria-live="polite" aria-atomic="true">
        <span className="demo-label">Animal demonstrativo · política de teste v1</span>
        <h3 className={scenario.tone}>{scenario.status}</h3>
        <p>{scenario.reason}</p>
        <p className="evidence-line">{scenario.evidence}</p>
      </div>
      <p className="demo-note">
        Simulação educativa com dados fictícios. Não consulta o Titan nem representa uma avaliação
        regulatória real.
      </p>
    </div>
  )
}

export function LivestockHero() {
  return (
    <section className="hero titan-hero">
      <img
        className="hero-landscape"
        src="/images/titan-livestock.webp"
        alt="Rebanho bovino em uma paisagem rural ao pôr do sol, imagem ilustrativa do Titan Livestock"
        fetchPriority="high"
        width="2816"
        height="1536"
      />
      <div className="container hero-content">
        <TitanIdentity name="Livestock" className="titan-identity-on-dark" />
        <p className="eyebrow">1way · Tecnologia para cadeias de confiança</p>
        <p className="hero-product">TITAN LIVESTOCK</p>
        <h1>
          A história do rebanho.
          <br />
          <em>A confiança em cada decisão.</em>
        </h1>
        <p className="lead">
          O Titan vai além da rastreabilidade: é uma plataforma de confiança para apoiar decisões
          com evidências. Na cadeia da carne, o Livestock conecta a origem do animal, seu histórico
          e as regras de cada mercado para tornar as decisões mais claras e auditáveis.
        </p>
        <div className="hero-actions">
          <a className="button" href="#livestock">
            Explorar o Livestock
          </a>
          <a className="button secondary" href="/livestock#demonstracao">
            Entender na prática
          </a>
        </div>
        <p className="hero-stage">Protótipo funcional · Em desenvolvimento · Validação local</p>
      </div>
      <div className="hero-caption">Imagem ilustrativa do projeto</div>
    </section>
  )
}

export function ProblemSection() {
  return (
    <section id="problema" className="section" aria-labelledby="problema-titulo">
      <div className="container split-intro">
        <div>
          <p className="kicker">O desafio da cadeia</p>
          <h2 id="problema-titulo">
            Registrar é o começo.
            <br />
            Comprovar é o desafio.
          </h2>
        </div>
        <div>
          <p className="section-lead">
            A origem está em um documento. O tratamento, em outro sistema. A regra mudou. Quando
            chega a hora de comprar, vender ou auditar, como reconstruir o caminho da decisão?
          </p>
          <div className="problem-points">
            <article>
              <h3>Informação fragmentada</h3>
              <p>Dados dispersos dificultam conectar animais, propriedades e acontecimentos.</p>
            </article>
            <article>
              <h3>Regras que evoluem</h3>
              <p>
                Uma conclusão precisa preservar a regra e as evidências conhecidas naquele momento.
              </p>
            </article>
            <article>
              <h3>Lacunas invisíveis</h3>
              <p>
                Sem indicar o que falta, um resultado isolado pode esconder incertezas relevantes.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export function LivestockSection() {
  return (
    <section
      id="livestock"
      className="section livestock-section"
      aria-labelledby="livestock-titulo"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="kicker">Primeira vertical · foco atual</p>
            <h2 id="livestock-titulo">Titan Livestock</h2>
            <p className="section-lead">Uma trajetória conectada. Uma decisão explicável.</p>
          </div>
          <a className="text-link" href="/sobre#contato">
            Conversar sobre um futuro piloto
          </a>
        </div>
        <div className="livestock-intro">
          <p>
            Para frigoríficos, exportadores e equipes que precisam avaliar fornecedores e demonstrar
            origem e conformidade. Para produtores, a proposta é tornar visível o que atende aos
            requisitos de um mercado e o que ainda falta comprovar.
          </p>
          <p>
            O Livestock reúne a história do animal, aplica políticas versionadas e apresenta o
            resultado com razões e limitações. A mesma base permite revisar decisões e organizar a
            documentação para auditoria.
          </p>
        </div>
        <div className="capability-grid">
          {capabilities.map(([title, description]) => (
            <article key={title}>
              <span className="capability-mark" aria-hidden="true">
                ✦
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <p className="scope-note">
          Capacidades presentes no protótipo e verificadas em ambiente de desenvolvimento. Regras
          reais de mercado, integrações e usabilidade ainda precisam de validação com os
          responsáveis e usuários.
        </p>
      </div>
    </section>
  )
}

export function DemoSection() {
  return (
    <section id="demonstracao" className="section" aria-labelledby="demo-titulo">
      <div className="container demo-layout">
        <div>
          <p className="kicker">Da informação à explicação</p>
          <h2 id="demo-titulo">“Este animal pode ir para este mercado?”</h2>
          <p className="section-lead">
            A estrutura do Titan ajuda a decidir ao reunir o histórico, avaliar requisitos e mostrar
            o que sustenta cada resultado. Uma evidência ausente aparece como lacuna; um requisito
            não atendido tem uma razão identificável. Assim, a equipe pode avaliar riscos, priorizar
            pendências e encaminhar o caso para revisão com mais contexto.
          </p>
          <ol className="journey">
            <li>
              <strong>Reunir</strong>
              <span>Histórico, documentos e fontes.</span>
            </li>
            <li>
              <strong>Avaliar</strong>
              <span>Política e requisitos versionados.</span>
            </li>
            <li>
              <strong>Revisar e decidir</strong>
              <span>Razões, autoridade e limites.</span>
            </li>
            <li>
              <strong>Comprovar</strong>
              <span>Dossiê com os elementos da decisão.</span>
            </li>
          </ol>
        </div>
        <DecisionDemo />
      </div>
    </section>
  )
}

export function CoreSection() {
  return (
    <section id="core" className="section core-section" aria-labelledby="core-titulo">
      <div className="container">
        <div className="core-intro">
          <div>
            <p className="kicker">A tecnologia por trás</p>
            <h2 id="core-titulo">Titan Core</h2>
            <p className="core-statement">
              A confiança precisa
              <br />
              de uma base.
            </p>
          </div>
          <div>
            <p>
              O Core é o núcleo comum do Titan. Organiza evidências, regras, avaliações, decisões e
              dossiês, enquanto cada vertical acrescenta o conhecimento do seu setor.
            </p>
            <p>
              Essa estrutura faz do Titan uma plataforma de confiança: além de registrar por onde um
              ativo passou, permite entender quais informações sustentam uma decisão, quais
              critérios foram aplicados, quem foi responsável e o que ainda precisa ser esclarecido.
              A tecnologia apoia a análise e a decisão das pessoas responsáveis pela operação.
            </p>
            <p>
              Uma decisão permanece ligada ao que se sabia na época. Novas evidências e correções
              entram na história sem apagar o registro anterior.
            </p>
          </div>
        </div>
        <div className="core-grid">
          {coreCapabilities.map(([title, description]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="core-flow" aria-label="Fluxo do Titan Core">
          {['Evidência', 'Política', 'Avaliação', 'Decisão', 'Dossiê'].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <p className="core-principle">
          Cada conclusão guarda suas razões. A integridade permite conferir a preservação do
          registro; a qualidade da informação depende da fonte.
        </p>
      </div>
    </section>
  )
}

export function ImpactSection() {
  return (
    <section className="section" aria-labelledby="impacto-titulo">
      <div className="container split-intro">
        <div>
          <p className="kicker">Propósito e modelo de negócio</p>
          <h2 id="impacto-titulo">Tecnologia para valorizar a origem responsável.</h2>
        </div>
        <div>
          <p className="section-lead">
            A 1way nasce com o agro como primeiro campo de aplicação. Queremos ajudar quem compra a
            entender riscos e quem produz com responsabilidade a demonstrar sua trajetória.
          </p>
          <div className="impact-grid">
            <article>
              <h3>Valor para a cadeia</h3>
              <p>
                Organizar a diligência, dar visibilidade às lacunas e apoiar decisões com evidências
                rastreáveis.
              </p>
            </article>
            <article>
              <h3>Modelo previsto</h3>
              <p>
                Assinatura B2B para frigoríficos e exportadores, com possibilidades de parceria com
                certificadoras e cooperativas.
              </p>
            </article>
          </div>
          <p className="scope-note">
            O impacto socioambiental e o valor comercial são hipóteses a medir em pilotos. Ainda não
            há resultados de campo ou clientes atendidos.
          </p>
        </div>
      </div>
    </section>
  )
}

export function EcosystemSection() {
  return (
    <section id="produtos" className="section alt" aria-labelledby="produtos-titulo">
      <div className="container">
        <p className="kicker">O ecossistema Titan</p>
        <h2 id="produtos-titulo">Os softwares do Titan</h2>
        <p className="section-lead">
          O Livestock concentra o desenvolvimento atual. A arquitetura do Core abre possibilidades
          em outras cadeias que precisam demonstrar origem, histórico e conformidade.
        </p>
        <div className="ecosystem-grid" role="group" aria-label="Produtos da família Titan">
          {products.map((product) => (
            <article key={product.id} className="card" data-status={product.status}>
              <TitanIdentity name={product.identity} />
              <div className="card-head">
                <h3>{product.name}</h3>
                <span className={`badge ${product.status}`}>{STATUS_LABELS[product.status]}</span>
              </div>
              <p className="tagline">{product.tagline}</p>
              <p>{product.description}</p>
              {product.href && (
                <Link className="text-link product-details" to={product.href}>
                  Conhecer {product.name}
                </Link>
              )}
            </article>
          ))}
        </div>
        <p className="scope-note">
          O Asset já foi iniciado e sua evolução está em pausa. Mining e Woods são aplicações
          planejadas. O desenvolvimento ativo permanece concentrado no Livestock; estas verticais
          ainda não têm oferta comercial em produção.
        </p>
        <div className="new-chains" aria-labelledby="cadeias-titulo">
          <div className="split-intro">
            <div>
              <p className="kicker">Um núcleo, muitas possibilidades</p>
              <h3 id="cadeias-titulo">Da pecuária ao açaí. Do café a novas cadeias.</h3>
            </div>
            <p className="section-lead">
              Sempre que uma cadeia precisa demonstrar de onde um produto veio, por quais etapas
              passou e o que sustenta uma decisão, existe uma possibilidade de aplicação do Titan.
              Cada setor exige suas próprias regras, fontes e validação com quem vive a operação.
            </p>
          </div>
          <div className="chain-grid">
            <article>
              <span className="chain-category">Sociobiodiversidade</span>
              <h4>Cadeia do açaí</h4>
              <p>
                Conectar origem declarada, coleta, lotes, transporte e processamento, preservando a
                trajetória do produto e as evidências de cada etapa.
              </p>
              <p className="chain-question">
                De qual comunidade ou área veio este lote, e como essa origem foi documentada?
              </p>
            </article>
            <article>
              <span className="chain-category">Agricultura e qualidade</span>
              <h4>Cadeia do café</h4>
              <p>
                Relacionar propriedade, safra, lotes, beneficiamento e registros de qualidade aos
                documentos e critérios exigidos por diferentes compradores.
              </p>
              <p className="chain-question">
                Quais registros sustentam a origem e os atributos declarados deste café?
              </p>
            </article>
            <article>
              <span className="chain-category">Outras fronteiras</span>
              <h4>Cacau, mel, frutas e além</h4>
              <p>
                Explorar rastreabilidade e cadeia de custódia em alimentos, produtos do extrativismo
                e outras cadeias com requisitos de origem e conservação.
              </p>
              <p className="chain-question">
                O que precisamos comprovar, para quem e com quais evidências?
              </p>
            </article>
          </div>
          <div className="expansion-note">
            <p>
              <strong>A base se repete; o conhecimento de cada cadeia é específico.</strong> O Core
              oferece os conceitos de evidência, histórico, regra e decisão. Uma nova vertical
              precisa traduzir esses conceitos para a realidade do setor, validar integrações e
              demonstrar valor em campo.
            </p>
            <p className="scope-note">
              Açaí, café e as demais cadeias citadas são possibilidades exploratórias, sem produto
              disponível ou compromisso de lançamento.
            </p>
            <a className="text-link" href="/sobre#contato">
              Conversar sobre a sua cadeia
            </a>
          </div>
        </div>
        <div className="application-possibilities" aria-labelledby="possibilidades-titulo">
          <p className="kicker">Além das primeiras verticais</p>
          <h3 id="possibilidades-titulo">Onde mais a confiança pode fazer diferença?</h3>
          <p className="section-lead">
            Uma lista de possibilidades para explorar: onde há documentos, responsabilidades e
            decisões que precisam ser explicadas, a estrutura do Titan pode encontrar novas
            aplicações.
          </p>
          <dl className="possibilities-list">
            {applicationPossibilities.map(([name, description]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
          <p className="scope-note">
            Ideias exploratórias, sem produto disponível ou compromisso de lançamento. Cada
            aplicação depende de validação com o setor, requisitos próprios e regras de acesso e
            proteção de dados adequadas ao contexto.
          </p>
        </div>
      </div>
    </section>
  )
}

export function AboutSection() {
  return (
    <section id="sobre" className="section" aria-labelledby="sobre-titulo">
      <div className="container">
        <div className="split-intro">
          <div>
            <p className="kicker">Da ideia ao protótipo</p>
            <h2 id="sobre-titulo">Sobre a 1way</h2>
            <BrandLogo className="about-logo" />
          </div>
          <div>
            <p className="section-lead">
              A 1way é a startup por trás do Titan, do CVLIVRE, do 1Way English e do 1Way Smart
              Call, aplicação de fila digital. O projeto Titan é liderado por {company.owner},
              engenheiro de software com experiência em manutenção aeronáutica, automotiva e
              industrial e gestão de operações.
            </p>
            <p>
              Essa vivência em contextos nos quais rastreabilidade importa inspira a construção de
              uma plataforma de decisões auditáveis, começando pela pecuária.
            </p>
          </div>
        </div>
        <ol className="timeline">
          <li>
            <time dateTime="2026-02">Fevereiro de 2026</time>
            <h3>Concepção</h3>
            <p>Início do projeto e definição da visão de confiança baseada em evidências.</p>
          </li>
          <li>
            <time dateTime="2026-05">Maio de 2026</time>
            <h3>Desenvolvimento</h3>
            <p>Início aproximado da construção do Titan Core e do Livestock.</p>
          </li>
          <li>
            <time dateTime="2026-11">Novembro de 2026</time>
            <h3>Protótipo funcional</h3>
            <p>
              Fluxos e testes locais com dados sintéticos; refinamento da interface em andamento.
            </p>
          </li>
          <li>
            <span className="timeline-next">Próxima etapa</span>
            <h3>Validação com o mercado</h3>
            <p>Ouvir usuários, definir requisitos de piloto e medir valor e impacto.</p>
          </li>
        </ol>
      </div>
    </section>
  )
}

export function FaqSection() {
  return (
    <section className="section alt" aria-labelledby="perguntas-titulo">
      <div className="container faq">
        <p className="kicker">Com transparência</p>
        <h2 id="perguntas-titulo">Perguntas sobre o projeto</h2>
        <details>
          <summary>Já posso contratar ou usar em produção?</summary>
          <p>
            O Titan está em desenvolvimento. O protótipo foi validado localmente com dados
            sintéticos. O próximo passo é melhorar a experiência de uso e estruturar a validação com
            potenciais clientes.
          </p>
        </details>
        <details>
          <summary>O Titan substitui os sistemas que já utilizo?</summary>
          <p>
            A proposta é atuar como camada de evidência e decisão, com integração aos sistemas
            existentes. Os contratos de integração estão parcialmente implementados; cada conexão
            precisa ser validada.
          </p>
        </details>
        <details>
          <summary>O que ainda está em desenvolvimento?</summary>
          <p>
            A interface está em refinamento. A captura offline em aplicativo de campo, a ingestão
            automática de GTA e a resolução de fornecedores indiretos por essa integração ainda não
            estão disponíveis. Regras reais de mercados e conexões externas precisam de validação
            específica.
          </p>
        </details>
        <details>
          <summary>Como a solução decide?</summary>
          <p>
            As avaliações seguem regras determinísticas e versionadas. A governança permite revisão
            humana. Um resultado incompleto permanece explícito, com as evidências ausentes e os
            limites da avaliação.
          </p>
        </details>
      </div>
    </section>
  )
}

export function ContactSection() {
  const [showContactOptions, setShowContactOptions] = useState(false)
  const [copyMessage, setCopyMessage] = useState('')
  const subject = 'Titan — conversa sobre o projeto'
  const gmailUrl = `https://mail.google.com/mail/?${new URLSearchParams({ view: 'cm', fs: '1', to: company.email, su: subject })}`
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(company.email)
      setCopyMessage('E-mail copiado. Cole no serviço de e-mail de sua preferência.')
    } catch {
      setCopyMessage(
        `Não foi possível copiar automaticamente. Copie este endereço: ${company.email}`,
      )
    }
  }
  return (
    <section id="contato" className="section contact-section" aria-labelledby="contato-titulo">
      <div className="container contact-layout">
        <div>
          <p className="kicker">Vamos construir essa próxima etapa</p>
          <h2 id="contato-titulo">A sua experiência no campo pode fazer parte dessa história.</h2>
          <p>
            Atua em frigorífico, exportadora, cooperativa ou certificadora? Vamos conversar sobre os
            desafios da sua operação e possibilidades de validação do Titan Livestock.
          </p>
          <button
            type="button"
            className="button"
            aria-expanded={showContactOptions}
            aria-controls="contact-options"
            onClick={() => setShowContactOptions(!showContactOptions)}
          >
            Conversar sobre o projeto
          </button>
          {showContactOptions && (
            <div
              id="contact-options"
              className="contact-options"
              role="region"
              aria-label="Opções de contato"
            >
              <h3>Como prefere escrever para a 1way?</h3>
              <p>Escolha uma opção para preparar sua mensagem. O envio é feito por você.</p>
              <div className="contact-option-actions">
                <a
                  className="button"
                  href={`${company.whatsappHref}?text=${encodeURIComponent('Olá! Gostaria de conversar sobre os projetos da 1way.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Conversar pelo WhatsApp (nova aba)
                </a>
                <a
                  className="button secondary"
                  href={`mailto:${company.email}?subject=${encodeURIComponent(subject)}`}
                >
                  Abrir aplicativo de e-mail
                </a>
                <a
                  className="button secondary"
                  href={gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Escrever no Gmail (nova aba)
                </a>
                <button type="button" className="button secondary" onClick={() => void copyEmail()}>
                  Copiar e-mail
                </button>
              </div>
              <p className="hint">E-mail: {company.email}</p>
              <p role="status" className="contact-copy-status">
                {copyMessage}
              </p>
            </div>
          )}
        </div>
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
          <dt>WhatsApp</dt>
          <dd>
            <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer">
              Abrir conversa no WhatsApp (nova aba)
            </a>
          </dd>
          <dt>Endereço</dt>
          <dd>
            <address>{formatAddress()}</address>
          </dd>
        </dl>
      </div>
    </section>
  )
}
