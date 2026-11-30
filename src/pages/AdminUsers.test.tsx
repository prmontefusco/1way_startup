import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { UserProfile } from '../users/types'
import { AdminUsers } from './AdminUsers'

const listUsers = vi.fn()
const updateUserAccess = vi.fn()

vi.mock('../users/userService', () => ({
  listUsers: () => listUsers(),
  updateUserAccess: (...args: unknown[]) => updateUserAccess(...args),
}))
vi.mock('../auth/AuthContext', () => ({
  useAuth: () => ({ status: 'signedIn', user: { uid: 'admin' }, profile: null, profileError: null }),
}))

const person = (uid: string, over: Partial<UserProfile> = {}): UserProfile => ({
  uid,
  email: `${uid}@x.co`,
  displayName: uid.toUpperCase(),
  role: 'customer',
  status: 'active',
  createdAt: new Date('2026-11-01T12:00:00Z'),
  updatedAt: null,
  ...over,
})

describe('AdminUsers', () => {
  beforeEach(() => {
    listUsers.mockReset()
    updateUserAccess.mockReset()
    listUsers.mockResolvedValue([person('admin', { role: 'admin' }), person('ana'), person('bia', { status: 'suspended' })])
  })

  it('lista os usuários com acesso e situação', async () => {
    render(<AdminUsers />)
    expect(await screen.findByText('ana@x.co')).toBeInTheDocument()
    expect(screen.getByLabelText('Acesso de ANA')).toHaveValue('customer')
    expect(screen.getByLabelText('Situação de BIA')).toHaveValue('suspended')
  })

  it('não deixa o administrador alterar o próprio acesso', async () => {
    render(<AdminUsers />)
    await screen.findByText('ana@x.co')
    expect(screen.getByLabelText('Acesso de ADMIN')).toBeDisabled()
    expect(screen.getByLabelText('Situação de ADMIN')).toBeDisabled()
    const row = screen.getByText('ADMIN').closest('tr')!
    expect(within(row).getByRole('button', { name: 'Salvar' })).toBeDisabled()
  })

  it('só habilita Salvar depois de mudar algo e grava papel e situação', async () => {
    updateUserAccess.mockResolvedValue(undefined)
    const user = userEvent.setup()
    render(<AdminUsers />)
    await screen.findByText('ana@x.co')
    const row = screen.getByText('ANA').closest('tr')!
    const save = within(row).getByRole('button', { name: 'Salvar' })
    expect(save).toBeDisabled()

    await user.selectOptions(screen.getByLabelText('Acesso de ANA'), 'staff')
    await user.selectOptions(screen.getByLabelText('Situação de ANA'), 'suspended')
    expect(save).toBeEnabled()
    await user.click(save)

    expect(updateUserAccess).toHaveBeenCalledWith('ana', { role: 'staff', status: 'suspended' })
    expect(await screen.findByText(/acesso de ANA atualizado/i)).toBeInTheDocument()
    expect(within(row).getByRole('button', { name: 'Salvar' })).toBeDisabled()
  })

  it('mostra o erro e mantém a edição quando o servidor recusa', async () => {
    updateUserAccess.mockRejectedValue({ code: 'permission-denied' })
    const user = userEvent.setup()
    render(<AdminUsers />)
    await screen.findByText('ana@x.co')

    await user.selectOptions(screen.getByLabelText('Acesso de ANA'), 'admin')
    await user.click(within(screen.getByText('ANA').closest('tr')!).getByRole('button', { name: 'Salvar' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(/sem permissão/i)
    expect(screen.getByLabelText('Acesso de ANA')).toHaveValue('admin')
  })

  it('filtra por nome ou e-mail', async () => {
    const user = userEvent.setup()
    render(<AdminUsers />)
    await screen.findByText('ana@x.co')

    await user.type(screen.getByLabelText('Buscar por nome ou e-mail'), 'bia')

    expect(screen.queryByText('ana@x.co')).not.toBeInTheDocument()
    expect(screen.getByText('bia@x.co')).toBeInTheDocument()
  })

  it('diferencia falha ao carregar de lista vazia e permite tentar de novo', async () => {
    listUsers.mockRejectedValueOnce({ code: 'permission-denied' })
    const user = userEvent.setup()
    render(<AdminUsers />)

    expect(await screen.findByRole('alert')).toHaveTextContent(/sem permissão/i)
    expect(screen.queryByText(/nenhum usuário encontrado/i)).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Tentar de novo' }))
    expect(await screen.findByText('ana@x.co')).toBeInTheDocument()
  })
})
