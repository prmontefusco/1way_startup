import { Link } from 'react-router-dom'
import { TitanIdentity } from '../components/TitanIdentity'
import {
  AboutSection,
  ContactSection,
  CoreSection,
  DemoSection,
  EcosystemSection,
  FaqSection,
  ImpactSection,
  LivestockHero,
  LivestockSection,
  ProblemSection,
} from './TitanSections'

function PageIntro({ title, description }: { title: string; description: string }) {
  return (
    <section className="section page-intro">
      <div className="container">
        <Link className="text-link" to="/">
          Início
        </Link>
        <h1>{title}</h1>
        <p className="section-lead">{description}</p>
      </div>
    </section>
  )
}
export function CorePage() {
  return (
    <main className="showcase">
      <PageIntro
        title="Titan Core"
        description="O núcleo técnico da plataforma de confiança: implementado e validado localmente, com capacidades complementares em evolução."
      />
      <CoreSection />
      <div className="container core-identity">
        <TitanIdentity name="Core" />
      </div>
      <section className="section">
        <div className="container split-intro">
          <div>
            <p className="kicker">O significado que nos orienta</p>
            <h2>1way: uma via comum para a confiança.</h2>
          </div>
          <div>
            <p>
              A 1way é a empresa por trás do Titan. O nome expressa a ideia de uma via comum para
              conectar informações, evidências e decisões. O Titan Core concretiza essa visão como
              base tecnológica compartilhada.
            </p>
            <p>
              Cada vertical acrescenta o conhecimento do seu setor. Assim, pecuária, ativos técnicos
              e novas cadeias podem compartilhar os mesmos princípios de integridade,
              explicabilidade e responsabilidade.
            </p>
            <Link className="text-link" to="/verticais">
              Conheça as aplicações possíveis
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
export function LivestockPage() {
  return (
    <main className="showcase">
      <LivestockHero />
      <ProblemSection />
      <LivestockSection />
      <DemoSection />
      <ImpactSection />
      <FaqSection />
      <section className="section contact-section">
        <div className="container">
          <h2>Vamos conversar sobre a sua operação?</h2>
          <p>Conheça a 1way e entre em contato para discutir possibilidades de validação.</p>
          <Link className="button" to="/sobre#contato">
            Conversar sobre o Livestock
          </Link>
        </div>
      </section>
    </main>
  )
}
export function VerticalsPage() {
  return (
    <main className="showcase">
      <PageIntro
        title="Um núcleo. Muitas cadeias."
        description="Explore as verticais do Titan e as possibilidades de aplicar uma base de confiança a diferentes setores."
      />
      <EcosystemSection />
    </main>
  )
}
export function AboutPage() {
  return (
    <main className="showcase">
      <PageIntro
        title="Uma via para construir confiança."
        description="Conheça a 1way, a trajetória do Titan e as próximas etapas do projeto."
      />
      <AboutSection />
      <ContactSection />
    </main>
  )
}
