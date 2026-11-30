import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { authErrorMessage, sendResetEmail } from '../auth/authService'

export function ResetPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (busy) return
    setError(null)
    setBusy(true)
    try {
      await sendResetEmail(email)
      setSent(true)
    } catch (e) {
      const code = (e as { code?: string }).code
      // Por segurança, não revelamos se o e-mail tem conta: "usuário não encontrado" vira sucesso.
      if (code === 'auth/user-not-found' || code === 'auth/invalid-email') setSent(true)
      else setError(authErrorMessage(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="page narrow">
      <h1>Recuperar senha</h1>
      {sent ? (
        <p role="status" className="notice ok">
          Se existir uma conta com esse e-mail, enviamos um link para redefinir a senha. Confira também
          a caixa de spam.
        </p>
      ) : (
        <form onSubmit={submit} noValidate>
          <label htmlFor="email">E-mail da conta</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <p aria-live="polite" className="form-error" role={error ? 'alert' : undefined}>
            {error}
          </p>
          <button type="submit" className="button" disabled={busy || !email.trim()}>
            {busy ? 'Enviando…' : 'Enviar link'}
          </button>
        </form>
      )}
      <p className="form-links">
        <Link to="/entrar">Voltar para entrar</Link>
      </p>
    </main>
  )
}
