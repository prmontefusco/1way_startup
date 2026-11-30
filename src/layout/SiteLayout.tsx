import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { signOut } from '../auth/signOut'
import { useAuth } from '../auth/AuthContext'
import { company } from '../config/company'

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
      <ScrollManager />
      <a href="#conteudo" className="skip-link">
        Ir para o conteúdo
      </a>
      <header className="site-header">
        <div className="container header-row">
          <Link to="/" className="brand" aria-label="1way — página inicial">
            1way
          </Link>
          <nav aria-label="Principal" className="main-nav">
            <Link to="/#produtos">Produtos</Link>
            <Link to="/#sobre">Sobre</Link>
            <Link to="/#contato">Contato</Link>
            <AccountLinks />
          </nav>
        </div>
      </header>
      <div id="conteudo">
        <Outlet />
      </div>
      <footer className="site-footer">
        <div className="container footer-row">
          <p>© 2026 {company.name}. Todos os direitos reservados.</p>
          <p>
            <Link to="/privacidade">Privacidade</Link>
          </p>
        </div>
      </footer>
    </>
  )
}
