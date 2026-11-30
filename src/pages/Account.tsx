import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { authErrorMessage, resendVerificationEmail, signOutUser } from '../auth/authService'
import { useAuth } from '../auth/AuthContext'
import { updateOwnDisplayName } from '../users/userService'
import { ROLE_LABELS, STATUS_LABELS } from '../users/types'

export function Account() {
  const auth = useAuth()
  const [name, setName] = useState<string | null>(null)
  const [message, setMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)
  const [busy, setBusy] = useState(false)

  // Este componente só é montado dentro de <RequireAuth>, mas o tipo não sabe disso.
  if (auth.status !== 'signedIn' || !auth.profile) return null
  const { user, profile } = auth
  const currentName = name ?? profile.displayName

  async function save(event: FormEvent) {
    event.preventDefault()
    if (busy) return
    if (!currentName.trim()) {
      setMessage({ kind: 'error', text: 'Informe seu nome.' })
      return
    }
    setBusy(true)
    setMessage(null)
    try {
      await updateOwnDisplayName(profile.uid, currentName)
      setName(null)
      setMessage({ kind: 'ok', text: 'Nome atualizado.' })
    } catch (e) {
      setMessage({ kind: 'error', text: authErrorMessage(e) })
    } finally {
      setBusy(false)
    }
  }

  async function resend() {
    try {
      await resendVerificationEmail(user)
      setMessage({ kind: 'ok', text: 'Enviamos um novo e-mail de verificação.' })
    } catch (e) {
      setMessage({ kind: 'error', text: authErrorMessage(e) })
    }
  }

  return (
    <main className="page narrow">
      <h1>Minha conta</h1>

      {!user.emailVerified && (
        <p className="notice warn" role="status">
          Seu e-mail ainda não foi verificado.{' '}
          <button type="button" className="linklike" onClick={() => void resend()}>
            Reenviar e-mail de verificação
          </button>
        </p>
      )}

      <dl className="contact">
        <dt>E-mail</dt>
        <dd>{profile.email}</dd>
        <dt>Tipo de acesso</dt>
        <dd>{ROLE_LABELS[profile.role]}</dd>
        <dt>Situação</dt>
        <dd>{STATUS_LABELS[profile.status]}</dd>
      </dl>

      <form onSubmit={save} noValidate>
        <label htmlFor="nome">Nome</label>
        <input id="nome" value={currentName} onChange={(e) => setName(e.target.value)} />
        <p
          aria-live="polite"
          className={message?.kind === 'error' ? 'form-error' : 'form-ok'}
          role={message?.kind === 'error' ? 'alert' : undefined}
        >
          {message?.text}
        </p>
        <button type="submit" className="button" disabled={busy || currentName.trim() === profile.displayName}>
          {busy ? 'Salvando…' : 'Salvar nome'}
        </button>
      </form>

      <p className="form-links">
        {profile.role === 'admin' && <Link to="/admin/usuarios">Gerenciar usuários</Link>}{' '}
        <button type="button" className="linklike" onClick={() => void signOutUser()}>
          Sair
        </button>
      </p>
    </main>
  )
}
