import { render, screen } from '@testing-library/react'
import { MemoryRouter, Link } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { Seo } from './Seo'

it('atualiza todos os metadados ao navegar e remove canonical e schema da área de conta', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={['/livestock']}>
      <Seo />
      <Link to="/asset">Asset</Link>
      <Link to="/conta">Conta</Link>
    </MemoryRouter>,
  )
  expect(document.title).toContain('Titan Livestock')
  await user.click(screen.getByRole('link', { name: 'Asset' }))
  expect(document.title).toContain('Titan Asset')
  expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1)
  expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
    'https://1way.com.br/asset',
  )
  expect(document.head.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(
    'https://1way.com.br/asset',
  )
  await user.click(screen.getByRole('link', { name: 'Conta' }))
  expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
    'noindex, follow',
  )
  expect(document.head.querySelector('link[rel="canonical"]')).toBeNull()
  expect(document.head.querySelector('script[type="application/ld+json"]')).toBeNull()
})
