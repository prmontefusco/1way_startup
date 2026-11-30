import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { MIN_PASSWORD_LENGTH, authErrorMessage, registerWithEmail } from '../auth/authService'
import { useAuth } from '../auth/AuthContext'

export function validateRegistration(input: {
  name: string
  email: string
  password: string
  confirm: string
  consent: boolean
}): string | null {
  if (!input.name.trim()) return 'Informe seu nome.'
  if (!/^\S+@\S+\.\S+$/.test(input.email.trim())) return 'Informe um e-mail válido.'
  if (input.password.length < MIN_PASSWORD_LENGTH) {
    return `A senha precisa ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`
  }
  if (input.password !== input.confirm) return 'A confirmação não é igual à senha.'
  if (!input.consent) return 'É preciso concordar com o tratamento dos dados para criar a conta.'
  return null
}

export function Register() {
  const auth = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [consent, setConsent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  if (auth.status === 'signedIn' && !busy) return <Navigate to="/conta" replace />

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (busy) return
    const problem = validateRegistration({ name, email, password, confirm, consent })
    if (problem) {
      setError(problem)
      return
    }
    setError(null)
    setBusy(true)
    try {
      await registerWithEmail(name, email, password)
      navigate('/conta', { replace: true })
    } catch (e) {
      setError(authErrorMessage(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="page narrow">
      <h1>Criar conta</h1>
      {auth.status === 'unconfigured' && (
        <p role="alert" className="notice warn">
          O Firebase ainda não foi configurado neste ambiente. Veja o README.
        </p>
      )}
      <form onSubmit={submit} noValidate>
        <label htmlFor="nome">Nome</label>
        <input id="nome" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label htmlFor="senha">Senha</label>
        <input
          id="senha"
          type="password"
          autoComplete="new-password"
          required
          aria-describedby="senha-ajuda"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p id="senha-ajuda" className="hint">
          Mínimo de {MIN_PASSWORD_LENGTH} caracteres.
        </p>
        <label htmlFor="confirmar">Confirmar senha</label>
        <input
          id="confirmar"
          type="password"
          autoComplete="new-password"
          required
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        <label className="check" htmlFor="consentimento">
          <input
            id="consentimento"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
          />
          <span>
            Li e concordo com o tratamento dos meus dados descrito na{' '}
            <Link to="/privacidade">política de privacidade</Link>.
          </span>
        </label>
        <p aria-live="polite" className="form-error" role={error ? 'alert' : undefined}>
          {error}
        </p>
        <button type="submit" className="button" disabled={busy || auth.status === 'unconfigured'}>
          {busy ? 'Criando…' : 'Criar conta'}
        </button>
      </form>
      <p className="form-links">
        Já tem conta? <Link to="/entrar">Entrar</Link>
      </p>
    </main>
  )
}
