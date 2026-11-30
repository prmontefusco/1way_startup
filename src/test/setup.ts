import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => cleanup())

// O jsdom não implementa rolagem.
Element.prototype.scrollIntoView = () => undefined
window.scrollTo = () => undefined
