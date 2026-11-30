import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Login, safeNext } from './Login'

const signIn = vi.fn()
let authState: { status: string } = { status: 'signedOut' }

vi.mock('../auth/authService', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../auth/authService')>()),
  signInWithEmail: (...args: unknown[]) => signIn(...args),
}))
vi.mock('../auth/AuthContext', () => ({ useAuth: () => authState }))

function renderLogin(url = '/entrar') {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/entrar" element={<Login />} />
        <Route path="/conta" element={<h1>Conta</h1>} />
        <Route path="/admin/usuarios" element={<h1>Painel</h1>} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('safeNext', () => {
  it.each([
    ['/admin/usuarios', '/admin/usuarios'],
    [null, '/conta'],
    ['', '/conta'],
    ['https://evil.test', '/conta'],
    ['//evil.test', '/conta'],
    ['javascript:alert(1)', '/conta'],
  ])('%s -> %s', (input, expected) => {
    expect(safeNext(input)).toBe(expected)
  })
})

describe('Login', () => {
  beforeEach(() => {
    signIn.mockReset()
    authState = { status: 'signedOut' }
  })

  it('entra com e-mail e senha e vai para a conta', async () => {
    signIn.mockResolvedValue(undefined)
    const user = userEvent.setup()
    renderLogin()

    await user.type(screen.getByLabelText('E-mail'), 'a@b.co')
    await user.type(screen.getByLabelText('Senha'), 'segredo123')
    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(signIn).toHaveBeenCalledWith('a@b.co', 'segredo123')
    expect(await screen.findByRole('heading', { name: 'Conta' })).toBeInTheDocument()
  })

  it('volta ao destino pedido (next) depois de entrar', async () => {
    signIn.mockResolvedValue(undefined)
    const user = userEvent.setup()
    renderLogin('/entrar?next=%2Fadmin%2Fusuarios')

    await user.type(screen.getByLabelText('E-mail'), 'a@b.co')
    await user.type(screen.getByLabelText('Senha'), 'segredo123')
    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(await screen.findByRole('heading', { name: 'Painel' })).toBeInTheDocument()
  })

  it('mostra mensagem genérica quando a senha está errada, sem revelar se o e-mail existe', async () => {
    signIn.mockRejectedValue({ code: 'auth/invalid-credential' })
    const user = userEvent.setup()
    renderLogin()

    await user.type(screen.getByLabelText('E-mail'), 'a@b.co')
    await user.type(screen.getByLabelText('Senha'), 'errada')
    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('E-mail ou senha incorretos.')
    expect(screen.queryByRole('heading', { name: 'Conta' })).not.toBeInTheDocument()
  })

  it('mostra aviso e bloqueia o envio quando o Firebase não está configurado', () => {
    authState = { status: 'unconfigured' }
    renderLogin()
    expect(screen.getByRole('alert')).toHaveTextContent(/não foi configurado/i)
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeDisabled()
  })

  it('quem já está logado vai direto para a conta', async () => {
    authState = { status: 'signedIn' }
    renderLogin()
    await waitFor(() => expect(screen.getByRole('heading', { name: 'Conta' })).toBeInTheDocument())
  })
})
