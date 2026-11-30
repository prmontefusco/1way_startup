import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => cleanup())

// O jsdom não implementa rolagem. (Testes em ambiente `node` não têm DOM: nada a ajustar.)
if (typeof Element !== 'undefined') {
  Element.prototype.scrollIntoView = () => undefined
  window.scrollTo = () => undefined
}
