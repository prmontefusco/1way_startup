import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { signOut } from '../auth/signOut'
import { useAuth } from '../auth/AuthContext'
import { company } from '../config/company'
import { BrandLogo } from '../components/BrandLogo'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': '1way | Uma via comum para decisões com confiança',
      '/titan-core': 'Titan Core | A base de confiança da 1way',
      '/livestock': 'Titan Livestock | Confiança em cada decisão',
      '/verticais': 'Verticais Titan | Um núcleo, muitas cadeias',
      '/sobre': 'Sobre a 1way | Trajetória e contato',
    }
    document.title = titles[pathname] ?? '1way | Plataforma Titan'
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
            <BrandLogo decorative />
          </Link>
          <nav aria-label="Principal" className="main-nav">
            <NavLink to="/" end>
              Início
            </NavLink>
            <NavLink to="/titan-core">Titan Core</NavLink>
            <NavLink to="/livestock">Livestock</NavLink>
            <NavLink to="/verticais">Verticais</NavLink>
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
