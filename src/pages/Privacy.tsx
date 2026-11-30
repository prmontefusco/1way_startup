import { company } from '../config/company'

// ATENÇÃO: texto-base escrito pelo time de desenvolvimento a partir do que o sistema de fato
// coleta hoje. Não foi revisado por assessoria jurídica; revise antes de divulgar o site.
export function Privacy() {
  return (
    <main className="page narrow-text container">
      <h1>Política de privacidade</h1>
      <p className="hint">Última atualização: 30 de novembro de 2026.</p>

      <h2>Quem somos</h2>
      <p>
        A {company.name} é responsável pelos dados tratados neste site. Responsável: {company.owner}.
        Contato: <a href={`mailto:${company.email}`}>{company.email}</a>.
      </p>

      <h2>Que dados coletamos</h2>
      <p>Ao criar uma conta, coletamos o seu nome e o seu e-mail, além da senha, que é guardada de forma protegida pelo serviço de autenticação e nunca fica visível para nós.</p>
      <p>Também registramos o tipo de acesso da conta, a situação (ativa ou suspensa) e as datas de criação e atualização.</p>

      <h2>Para que usamos</h2>
      <p>Para criar e manter a sua conta, permitir o seu acesso e entrar em contato sobre o serviço. Não vendemos os seus dados.</p>

      <h2>Onde ficam os dados</h2>
      <p>Os dados ficam nos serviços Firebase (Authentication e Firestore), da Google, que atuam como operadores dos dados em nosso nome.</p>

      <h2>Seus direitos</h2>
      <p>
        Você pode pedir acesso, correção ou eliminação dos seus dados, entre outros direitos previstos na Lei Geral de
        Proteção de Dados (Lei 13.709/2018), escrevendo para <a href={`mailto:${company.email}`}>{company.email}</a>.
      </p>
    </main>
  )
}
