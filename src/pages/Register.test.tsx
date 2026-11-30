import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Register, validateRegistration } from './Register'

// Função simples em vez de `vi.fn()`: o rastreio de promises rejeitadas do Vitest
// relatava como falha do teste uma rejeição que a tela trata corretamente.
const service = vi.hoisted(() => ({
  calls: [] as unknown[][],
  impl: (async () => undefined) as () => Promise<void>,
}))

vi.mock('../auth/authService', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../auth/authService')>()),
  registerWithEmail: (...args: unknown[]) => {
    service.calls.push(args)
    return service.impl()
  },
}))
vi.mock('../auth/AuthContext', () => ({ useAuth: () => ({ status: 'signedOut' }) }))

function renderRegister() {
  return render(
    <MemoryRouter initialEntries={['/cadastro']}>
      <Routes>
        <Route path="/cadastro" element={<Register />} />
        <Route path="/conta" element={<h1>Conta</h1>} />
        <Route path="/privacidade" element={<h1>Privacidade</h1>} />
      </Routes>
    </MemoryRouter>,
  )
}

const valid = { name: 'Maria', email: 'm@x.co', password: 'senha-forte', confirm: 'senha-forte', consent: true }

describe('validateRegistration', () => {
  it('aceita dados válidos', () => expect(validateRegistration(valid)).toBeNull())
  it.each([
    [{ name: '  ' }, 'Informe seu nome.'],
    [{ email: 'sem-arroba' }, 'Informe um e-mail válido.'],
    [{ password: 'curta', confirm: 'curta' }, 'A senha precisa ter pelo menos 8 caracteres.'],
    [{ confirm: 'diferente' }, 'A confirmação não é igual à senha.'],
    [{ consent: false }, 'É preciso concordar com o tratamento dos dados para criar a conta.'],
  ])('recusa %o', (patch, message) => {
    expect(validateRegistration({ ...valid, ...patch })).toBe(message)
  })
})

describe('Register', () => {
  beforeEach(() => {
    service.calls.length = 0
    service.impl = async () => undefined
  })

  async function fill(user: ReturnType<typeof userEvent.setup>, over: Partial<typeof valid> = {}) {
    const data = { ...valid, ...over }
    await user.type(screen.getByLabelText('Nome'), data.name)
    await user.type(screen.getByLabelText('E-mail'), data.email)
    await user.type(screen.getByLabelText('Senha'), data.password)
    await user.type(screen.getByLabelText('Confirmar senha'), data.confirm)
    if (data.consent) await user.click(screen.getByLabelText(/li e concordo/i))
  }

  it('cria a conta e abre a área do cliente', async () => {
    const user = userEvent.setup()
    renderRegister()

    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Criar conta' }))

    expect(service.calls).toEqual([['Maria', 'm@x.co', 'senha-forte']])
    expect(await screen.findByRole('heading', { name: 'Conta' })).toBeInTheDocument()
  })

  it('não chama o serviço quando falta o consentimento', async () => {
    const user = userEvent.setup()
    renderRegister()

    await fill(user, { consent: false })
    await user.click(screen.getByRole('button', { name: 'Criar conta' }))

    expect(service.calls).toHaveLength(0)
    expect(await screen.findByRole('alert')).toHaveTextContent(/concordar com o tratamento/i)
  })

  it('mostra o erro do serviço sem sair da tela', async () => {
    service.impl = () => Promise.reject({ code: 'auth/email-already-in-use' })
    const user = userEvent.setup()
    renderRegister()

    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Criar conta' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(/não foi possível criar a conta/i)
    expect(screen.queryByRole('heading', { name: 'Conta' })).not.toBeInTheDocument()
    expect(service.calls).toHaveLength(1)
  })
})
