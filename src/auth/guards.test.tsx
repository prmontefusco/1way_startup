import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { UserProfile } from '../users/types'
import { RequireAdmin, RequireAuth } from './guards'

let authState: unknown

vi.mock('./AuthContext', () => ({ useAuth: () => authState }))
vi.mock('./authService', () => ({ signOutUser: vi.fn() }))

const profile = (over: Partial<UserProfile> = {}): UserProfile => ({
  uid: 'u1',
  email: 'u@x.co',
  displayName: 'U',
  role: 'customer',
  status: 'active',
  createdAt: null,
  updatedAt: null,
  ...over,
})

function renderRoute(admin = false) {
  const content = <h1>Segredo</h1>
  return render(
    <MemoryRouter initialEntries={['/area']}>
      <Routes>
        <Route path="/entrar" element={<h1>Tela de login</h1>} />
        <Route
          path="/area"
          element={
            <RequireAuth>{admin ? <RequireAdmin>{content}</RequireAdmin> : content}</RequireAuth>
          }
        />
      </Routes>
    </MemoryRouter>,
  )
}

const signedIn = (p: UserProfile | null, profileError: string | null = null) => ({
  status: 'signedIn',
  user: { uid: 'u1' },
  profile: p,
  profileError,
})

describe('RequireAuth', () => {
  beforeEach(() => {
    authState = { status: 'loading' }
  })

  it('mostra carregando e não revela o conteúdo', () => {
    renderRoute()
    expect(screen.getByRole('status')).toHaveTextContent('Carregando')
    expect(screen.queryByText('Segredo')).not.toBeInTheDocument()
  })

  it('manda o visitante para o login', () => {
    authState = { status: 'signedOut' }
    renderRoute()
    expect(screen.getByRole('heading', { name: 'Tela de login' })).toBeInTheDocument()
  })

  it('explica quando o Firebase não está configurado', () => {
    authState = { status: 'unconfigured' }
    renderRoute()
    expect(screen.getByRole('heading', { name: /indisponível/i })).toBeInTheDocument()
  })

  it('libera cliente ativo', () => {
    authState = signedIn(profile())
    renderRoute()
    expect(screen.getByRole('heading', { name: 'Segredo' })).toBeInTheDocument()
  })

  it('bloqueia conta suspensa e explica', () => {
    authState = signedIn(profile({ status: 'suspended' }))
    renderRoute()
    expect(screen.getByRole('heading', { name: 'Conta suspensa' })).toBeInTheDocument()
    expect(screen.queryByText('Segredo')).not.toBeInTheDocument()
  })

  it('perfil ausente ou com erro não libera o conteúdo', () => {
    authState = signedIn(null)
    renderRoute()
    expect(screen.getByRole('alert')).toHaveTextContent(/perfil não foi encontrado/i)
    expect(screen.queryByText('Segredo')).not.toBeInTheDocument()
  })
})

describe('RequireAdmin', () => {
  it('nega cliente e staff', () => {
    for (const role of ['customer', 'staff'] as const) {
      authState = signedIn(profile({ role }))
      const { unmount } = renderRoute(true)
      expect(screen.getByRole('heading', { name: 'Acesso restrito' })).toBeInTheDocument()
      expect(screen.queryByText('Segredo')).not.toBeInTheDocument()
      unmount()
    }
  })

  it('libera administrador ativo', () => {
    authState = signedIn(profile({ role: 'admin' }))
    renderRoute(true)
    expect(screen.getByRole('heading', { name: 'Segredo' })).toBeInTheDocument()
  })

  it('administrador suspenso cai na tela de conta suspensa, não no painel', () => {
    authState = signedIn(profile({ role: 'admin', status: 'suspended' }))
    renderRoute(true)
    expect(screen.getByRole('heading', { name: 'Conta suspensa' })).toBeInTheDocument()
    expect(screen.queryByText('Segredo')).not.toBeInTheDocument()
  })
})
