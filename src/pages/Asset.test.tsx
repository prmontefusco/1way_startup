import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, it } from 'vitest'
import { AssetPage } from './Asset'

it('apresenta o Asset iniciado, com capacidades e limites de maturidade explícitos', () => {
  render(
    <MemoryRouter>
      <AssetPage />
    </MemoryRouter>,
  )
  expect(screen.getByRole('heading', { level: 1, name: 'Titan Asset' })).toBeInTheDocument()
  expect(screen.getByText('Desenvolvimento iniciado')).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Estoque e reservas' })).toBeInTheDocument()
  expect(screen.getByText(/ainda não dispõe de interface própria/i)).toBeInTheDocument()
  expect(screen.getByText(/evolução em pausa/i)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Conheça a estrutura do Titan Core' })).toHaveAttribute(
    'href',
    '/titan-core',
  )
})
