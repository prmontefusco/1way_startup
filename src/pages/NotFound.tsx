import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <main className="page narrow">
      <h1>Página não encontrada</h1>
      <p>O endereço que você tentou abrir não existe.</p>
      <p>
        <Link to="/">Voltar ao início</Link>
      </p>
    </main>
  )
}
