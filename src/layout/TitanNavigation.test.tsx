import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { expect, it } from 'vitest'
import { TitanNavigation } from './TitanNavigation'

it('abre as páginas Titan e fecha com Escape, clique fora e navegação', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter>
      <TitanNavigation />
      <button>Fora do menu</button>
      <Routes>
        <Route path="/asset" element={<h1>Página Asset</h1>} />
        <Route path="*" element={null} />
      </Routes>
    </MemoryRouter>,
  )
  const summary = screen.getByText('Titan', { exact: true })
  const details = summary.closest('details')!
  await user.click(summary)
  expect(details.open).toBe(true)
  expect(screen.getByRole('link', { name: 'Titan Livestock' })).toHaveAttribute(
    'href',
    '/livestock',
  )
  await user.keyboard('{Escape}')
  expect(details.open).toBe(false)
  expect(summary).toHaveFocus()
  await user.click(summary)
  await user.click(screen.getByRole('button', { name: 'Fora do menu' }))
  expect(details.open).toBe(false)
  await user.click(summary)
  await user.click(screen.getByRole('link', { name: 'Titan Asset' }))
  expect(screen.getByRole('heading', { name: 'Página Asset' })).toBeInTheDocument()
  expect(details.open).toBe(false)
  expect(details).toHaveClass('is-current')
})
