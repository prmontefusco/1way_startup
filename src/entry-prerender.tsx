import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { App } from './App'
import { AuthProvider } from './auth/AuthContext'

export { publicPaths, APP_PATHS, SITE_URL, renderSeoHead } from './config/seo'

export function render(path: string) {
  return renderToString(
    <StrictMode>
      <MemoryRouter initialEntries={[path]}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MemoryRouter>
    </StrictMode>,
  )
}
