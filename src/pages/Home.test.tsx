import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { Home } from './Home'

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  )
}

describe('Home institucional', () => {
  it('apresenta a empresa e a base comum', () => {
    renderHome()
    expect(screen.getByRole('heading', { level: 1, name: /uma base\. vários setores\./i })).toBeInTheDocument()
    expect(screen.getAllByText(/titan core/i).length).toBeGreaterThan(0)
  })

  it('mostra os cinco softwares, com o Core primeiro', () => {
    renderHome()
    const section = screen.getByRole('region', { name: /os softwares do titan/i })
    const names = within(section)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
    expect(names).toEqual(['Titan Core', 'Titan Livestock', 'Titan Asset', 'Titan Mining', 'Titan Woods'])
  })

  it('marca Asset, Mining e Woods como planejados', () => {
    renderHome()
    expect(screen.getAllByText('Planejado')).toHaveLength(3)
    expect(screen.getAllByText('Em desenvolvimento')).toHaveLength(2)
  })

  it('mostra os dados de contato com links que funcionam', () => {
    renderHome()
    expect(screen.getByText('Paulo Roberto Montefusco')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'prmontefusco@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:prmontefusco@gmail.com',
    )
    expect(screen.getByRole('link', { name: '+55 (67) 99175-3760' })).toHaveAttribute('href', 'tel:+5567991753760')
    expect(screen.getByText(/ponta porã\/ms/i)).toBeInTheDocument()
    expect(screen.getByText(/79905-252/)).toBeInTheDocument()
  })
})
