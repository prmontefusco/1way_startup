import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { RequireAdmin, RequireAuth } from './auth/guards'
import { SiteLayout } from './layout/SiteLayout'
import { Home } from './pages/Home'
import { AboutPage, CorePage, LivestockPage, VerticalsPage } from './pages/TitanPages'
import { NotFound } from './pages/NotFound'
import { Privacy } from './pages/Privacy'
import { AssetPage } from './pages/Asset'
import { PortfolioPage } from './pages/Portfolio'

// Páginas que falam com o Firebase: carregadas só quando visitadas.
const Account = lazy(() => import('./pages/Account').then((m) => ({ default: m.Account })))
const AdminUsers = lazy(() => import('./pages/AdminUsers').then((m) => ({ default: m.AdminUsers })))
const Login = lazy(() => import('./pages/Login').then((m) => ({ default: m.Login })))
const Register = lazy(() => import('./pages/Register').then((m) => ({ default: m.Register })))
const ResetPassword = lazy(() =>
  import('./pages/ResetPassword').then((m) => ({ default: m.ResetPassword })),
)

export function App() {
  return (
    <Suspense
      fallback={
        <p className="page narrow" role="status">
          Carregando…
        </p>
      }
    >
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="titan-core" element={<CorePage />} />
          <Route path="livestock" element={<LivestockPage />} />
          <Route path="asset" element={<AssetPage />} />
          <Route path="verticais" element={<VerticalsPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="sobre" element={<AboutPage />} />
          <Route path="entrar" element={<Login />} />
          <Route path="cadastro" element={<Register />} />
          <Route path="recuperar-senha" element={<ResetPassword />} />
          <Route path="privacidade" element={<Privacy />} />
          <Route
            path="conta"
            element={
              <RequireAuth>
                <Account />
              </RequireAuth>
            }
          />
          <Route
            path="admin/usuarios"
            element={
              <RequireAuth>
                <RequireAdmin>
                  <AdminUsers />
                </RequireAdmin>
              </RequireAuth>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
