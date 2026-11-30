import type { ReactNode } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { signOut } from './signOut'
import { useAuth } from './AuthContext'

function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="page narrow" role="main">
      <h1>{title}</h1>
      {children}
    </main>
  )
}

/** Exige login. Mostra avisos próprios para "Firebase sem configuração", carregando e perfil ausente. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const auth = useAuth()
  const location = useLocation()

  if (auth.status === 'unconfigured') {
    return (
      <Notice title="Área de clientes indisponível">
        <p>O Firebase ainda não foi configurado neste ambiente. Veja o README.</p>
      </Notice>
    )
  }
  if (auth.status === 'loading') {
    return (
      <p className="page narrow" role="status">
        Carregando…
      </p>
    )
  }
  if (auth.status === 'signedOut') {
    const next = encodeURIComponent(location.pathname)
    return <Navigate to={`/entrar?next=${next}`} replace />
  }
  if (auth.profileError || !auth.profile) {
    return (
      <Notice title="Não foi possível abrir sua conta">
        <p role="alert">
          {auth.profileError ?? 'Seu perfil não foi encontrado. Fale com a 1way.'}
        </p>
        <button type="button" className="button secondary" onClick={() => void signOut()}>
          Sair
        </button>
      </Notice>
    )
  }
  if (auth.profile.status === 'suspended') {
    return (
      <Notice title="Conta suspensa">
        <p role="alert">Sua conta está suspensa. Entre em contato com a 1way para regularizar.</p>
        <p>
          <Link to="/#contato">Ver contatos</Link>
        </p>
        <button type="button" className="button secondary" onClick={() => void signOut()}>
          Sair
        </button>
      </Notice>
    )
  }
  return <>{children}</>
}

/** Exige papel de administrador. Deve ser usado DENTRO de `RequireAuth`. */
export function RequireAdmin({ children }: { children: ReactNode }) {
  const auth = useAuth()
  if (auth.status !== 'signedIn' || auth.profile?.role !== 'admin') {
    return (
      <Notice title="Acesso restrito">
        <p role="alert">Esta área é só para administradores.</p>
        <p>
          <Link to="/conta">Voltar à minha conta</Link>
        </p>
      </Notice>
    )
  }
  return <>{children}</>
}
