import { useCallback, useEffect, useMemo, useState } from 'react'
import { authErrorMessage } from '../auth/authService'
import { useAuth } from '../auth/AuthContext'
import { listUsers, updateUserAccess } from '../users/userService'
import {
  ROLE_LABELS,
  STATUS_LABELS,
  USER_ROLES,
  USER_STATUSES,
  type UserAccess,
  type UserProfile,
} from '../users/types'

type Draft = Partial<UserAccess>

function formatDate(date: Date | null): string {
  return date ? date.toLocaleDateString('pt-BR') : '—'
}

export function AdminUsers() {
  const auth = useAuth()
  const myUid = auth.status === 'signedIn' ? auth.user.uid : null
  const [users, setUsers] = useState<UserProfile[] | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [drafts, setDrafts] = useState<Record<string, Draft>>({})
  const [savingUid, setSavingUid] = useState<string | null>(null)
  const [message, setMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)
  const [search, setSearch] = useState('')

  const load = useCallback(async () => {
    setLoadError(null)
    try {
      setUsers(await listUsers())
    } catch (e) {
      setLoadError(authErrorMessage(e))
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!users) return []
    if (!term) return users
    return users.filter(
      (u) => u.email.toLowerCase().includes(term) || u.displayName.toLowerCase().includes(term),
    )
  }, [users, search])

  function setDraft(uid: string, patch: Draft) {
    setDrafts((current) => ({ ...current, [uid]: { ...current[uid], ...patch } }))
  }

  async function save(user: UserProfile) {
    const draft = drafts[user.uid]
    if (!draft || savingUid) return
    const access: UserAccess = { role: draft.role ?? user.role, status: draft.status ?? user.status }
    setSavingUid(user.uid)
    setMessage(null)
    try {
      await updateUserAccess(user.uid, access)
      setUsers((current) => current?.map((u) => (u.uid === user.uid ? { ...u, ...access } : u)) ?? null)
      setDrafts(({ [user.uid]: _removed, ...rest }) => rest)
      setMessage({ kind: 'ok', text: `Acesso de ${user.displayName || user.email} atualizado.` })
    } catch (e) {
      setMessage({ kind: 'error', text: authErrorMessage(e) })
    } finally {
      setSavingUid(null)
    }
  }

  return (
    <main className="page">
      <div className="container">
        <h1>Usuários</h1>
        <p className="section-lead">
          Defina o tipo de acesso e suspenda contas. Você não pode alterar o próprio acesso.
        </p>

        <label htmlFor="busca" className="visually-hidden">
          Buscar por nome ou e-mail
        </label>
        <input
          id="busca"
          type="search"
          placeholder="Buscar por nome ou e-mail"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <p
          aria-live="polite"
          className={message?.kind === 'error' ? 'form-error' : 'form-ok'}
          role={message?.kind === 'error' ? 'alert' : undefined}
        >
          {message?.text}
        </p>

        {loadError && (
          <p role="alert" className="notice warn">
            {loadError}{' '}
            <button type="button" className="linklike" onClick={() => void load()}>
              Tentar de novo
            </button>
          </p>
        )}
        {!users && !loadError && <p role="status">Carregando usuários…</p>}

        {users && (
          <div className="table-wrap">
            <table>
              <caption className="visually-hidden">Usuários cadastrados</caption>
              <thead>
                <tr>
                  <th scope="col">Nome</th>
                  <th scope="col">E-mail</th>
                  <th scope="col">Acesso</th>
                  <th scope="col">Situação</th>
                  <th scope="col">Desde</th>
                  <th scope="col">
                    <span className="visually-hidden">Ações</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={6}>Nenhum usuário encontrado.</td>
                  </tr>
                )}
                {visible.map((user) => {
                  const isMe = user.uid === myUid
                  const draft = drafts[user.uid]
                  const role = draft?.role ?? user.role
                  const status = draft?.status ?? user.status
                  const changed = role !== user.role || status !== user.status
                  const label = user.displayName || user.email
                  return (
                    <tr key={user.uid}>
                      <th scope="row">
                        {user.displayName || '—'}
                        {isMe && <span className="badge planejado"> você</span>}
                      </th>
                      <td>{user.email}</td>
                      <td>
                        <select
                          aria-label={`Acesso de ${label}`}
                          value={role}
                          disabled={isMe || savingUid === user.uid}
                          onChange={(e) => setDraft(user.uid, { role: e.target.value as UserAccess['role'] })}
                        >
                          {USER_ROLES.map((r) => (
                            <option key={r} value={r}>
                              {ROLE_LABELS[r]}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <select
                          aria-label={`Situação de ${label}`}
                          value={status}
                          disabled={isMe || savingUid === user.uid}
                          onChange={(e) => setDraft(user.uid, { status: e.target.value as UserAccess['status'] })}
                        >
                          {USER_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {STATUS_LABELS[s]}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>{formatDate(user.createdAt)}</td>
                      <td>
                        <button
                          type="button"
                          className="button small"
                          disabled={isMe || !changed || savingUid !== null}
                          onClick={() => void save(user)}
                        >
                          {savingUid === user.uid ? 'Salvando…' : 'Salvar'}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}
