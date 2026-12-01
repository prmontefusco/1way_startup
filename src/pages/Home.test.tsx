import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Home } from './Home'
import { AboutPage, CorePage, LivestockPage, VerticalsPage } from './TitanPages'

function renderPage(element: React.ReactNode) {
  return render(<MemoryRouter>{element}</MemoryRouter>)
}
describe('Apresentação institucional em páginas', () => {
  it('mantém o início resumido e oferece caminhos para aprofundamento', () => {
    renderPage(<Home />)
    expect(screen.getByRole('heading', { level: 1, name: /uma via comum/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Conhecer o Livestock' })).toHaveAttribute(
      'href',
      '/livestock',
    )
    expect(screen.getByRole('link', { name: 'Explorar o Titan Core' })).toHaveAttribute(
      'href',
      '/titan-core',
    )
    expect(screen.getByRole('link', { name: 'Conhecer as verticais' })).toHaveAttribute(
      'href',
      '/verticais',
    )
    expect(screen.queryByRole('button', { name: 'Documento ausente' })).not.toBeInTheDocument()
  })
  it('preserva a demonstração na página Livestock', async () => {
    const user = userEvent.setup()
    renderPage(<LivestockPage />)
    await user.click(screen.getByRole('button', { name: 'Documento ausente' }))
    expect(screen.getByRole('heading', { name: 'Indeterminado' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Carência em curso' }))
    expect(screen.getByRole('heading', { name: 'Não elegível no cenário' })).toBeInTheDocument()
    expect(screen.getByText(/não consulta o titan/i)).toBeInTheDocument()
  })
  it('preserva os produtos e as possibilidades na página de verticais', () => {
    renderPage(<VerticalsPage />)
    const group = screen.getByRole('group', { name: 'Produtos da família Titan' })
    expect(
      within(group)
        .getAllByRole('heading', { level: 3 })
        .map((h) => h.textContent),
    ).toEqual(['Titan Core', 'Titan Livestock', 'Titan Asset', 'Titan Mining', 'Titan Woods'])
    expect(screen.getAllByText('Planejado')).toHaveLength(2)
    expect(screen.getByText('Desenvolvimento iniciado')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Conhecer Titan Asset' })).toHaveAttribute(
      'href',
      '/asset',
    )
    expect(screen.getByText('Núcleo implementado')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Cadeia do açaí' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Cadeia do café' })).toBeInTheDocument()
  })
  it('explica a relação da empresa com a base tecnológica', () => {
    renderPage(<CorePage />)
    expect(
      screen.getByRole('heading', { name: '1way: uma via comum para a confiança.' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/núcleo técnico da plataforma de confiança/i)).toBeInTheDocument()
  })
  it('preserva a cronologia e os contatos na página sobre', () => {
    renderPage(<AboutPage />)
    expect(screen.getByText('Fevereiro de 2026')).toBeInTheDocument()
    expect(screen.getByText('Maio de 2026')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'prmontefusco@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:prmontefusco@gmail.com',
    )
    expect(screen.getByText(/79905-252/)).toBeInTheDocument()
  })
})
