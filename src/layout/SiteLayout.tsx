import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { signOut } from '../auth/signOut'
import { useAuth } from '../auth/AuthContext'
import { company } from '../config/company'
import { BrandLogo } from '../components/BrandLogo'
import { Seo } from '../components/Seo'
import { TitanNavigation } from './TitanNavigation'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function AccountLinks() {
  const auth = useAuth()
  if (auth.status === 'signedIn' && auth.profile) {
    return (
      <>
        <NavLink to="/conta">Minha conta</NavLink>
        {auth.profile.role === 'admin' && <NavLink to="/admin/usuarios">Usuários</NavLink>}
        <button type="button" className="linklike" onClick={() => void signOut()}>
          Sair
        </button>
      </>
    )
  }
  return (
    <Link to="/entrar" className="button small">
      Entrar
    </Link>
  )
}

export function SiteLayout() {
  return (
    <>
      <Seo />
      <ScrollManager />
      <a href="#conteudo" className="skip-link">
        Ir para o conteúdo
      </a>
      <header className="site-header">
        <div className="container header-row">
          <Link to="/" className="brand" aria-label="1way — página inicial">
            <BrandLogo decorative />
          </Link>
          <nav aria-label="Principal" className="main-nav">
            <NavLink to="/" end>
              Início
            </NavLink>
            <TitanNavigation />
            <a
              href="https://call.1way.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="1Way Smart Call (nova aba)"
            >
              1Way Smart Call
            </a>
            <a
              href="https://cvlivre.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CVLivre (nova aba)"
            >
              CVLivre
            </a>
            <NavLink to="/portfolio">Portfólio</NavLink>
            <NavLink to="/sobre">Sobre e contato</NavLink>
            <AccountLinks />
          </nav>
        </div>
      </header>
      <div id="conteudo">
        <Outlet />
      </div>
      <footer className="site-footer">
        <div className="container footer-row">
          <Link to="/" aria-label="1way — página inicial">
            <BrandLogo decorative className="footer-logo" onDark />
          </Link>
          <p>© 2026 {company.name}. Todos os direitos reservados.</p>
          <p>
            <Link to="/privacidade">Privacidade</Link>
          </p>
        </div>
      </footer>
    </>
  )
}
