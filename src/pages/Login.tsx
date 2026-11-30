import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { authErrorMessage, signInWithEmail } from '../auth/authService'
import { useAuth } from '../auth/AuthContext'

/** Só aceita destinos internos (`/algo`), nunca `//outro-site` nem URLs completas. */
export function safeNext(next: string | null): string {
  return next && next.startsWith('/') && !next.startsWith('//') ? next : '/conta'
}

export function Login() {
  const auth = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = safeNext(params.get('next'))
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  if (auth.status === 'signedIn') return <Navigate to={next} replace />

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (busy) return
    setError(null)
    setBusy(true)
    try {
      await signInWithEmail(email, password)
      navigate(next, { replace: true })
    } catch (e) {
      setError(authErrorMessage(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="page narrow">
      <h1>Entrar</h1>
      {auth.status === 'unconfigured' && (
        <p role="alert" className="notice warn">
          O Firebase ainda não foi configurado neste ambiente. Veja o README.
        </p>
      )}
      <form onSubmit={submit} noValidate>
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
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p aria-live="polite" className="form-error" role={error ? 'alert' : undefined}>
          {error}
        </p>
        <button type="submit" className="button" disabled={busy || auth.status === 'unconfigured'}>
          {busy ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
      <p className="form-links">
        <Link to="/recuperar-senha">Esqueci a senha</Link> · <Link to="/cadastro">Criar conta</Link>
      </p>
    </main>
  )
}
