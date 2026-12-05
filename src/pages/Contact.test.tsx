import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { ContactSection } from './TitanSections'

it('oferece alternativas ao mailto e copia o e-mail sem enviar uma mensagem', async () => {
  const user = userEvent.setup()
  render(<ContactSection />)
  const button = screen.getByRole('button', { name: 'Conversar sobre o projeto' })
  expect(button).toHaveAttribute('aria-expanded', 'false')
  await user.click(button)
  const panel = screen.getByRole('region', { name: 'Opções de contato' })
  expect(button).toHaveAttribute('aria-expanded', 'true')
  const whatsapp = new URL(
    within(panel)
      .getByRole('link', { name: /Conversar pelo WhatsApp/ })
      .getAttribute('href')!,
  )
  expect(whatsapp.origin).toBe('https://wa.me')
  expect(whatsapp.pathname).toBe('/5567992753760')
  expect(whatsapp.searchParams.get('text')).toContain('projetos da 1way')
  const gmail = new URL(
    within(panel)
      .getByRole('link', { name: /Escrever no Gmail/ })
      .getAttribute('href')!,
  )
  expect(gmail.hostname).toBe('mail.google.com')
  expect(gmail.searchParams.get('to')).toBe('prmontefusco@gmail.com')
  await user.click(within(panel).getByRole('button', { name: 'Copiar e-mail' }))
  expect(await navigator.clipboard.readText()).toBe('prmontefusco@gmail.com')
  expect(within(panel).getByRole('status')).toHaveTextContent('E-mail copiado')
})
