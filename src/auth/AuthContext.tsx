import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { User } from 'firebase/auth'
import { isFirebaseConfigured } from '../firebase/env'
import type { UserProfile } from '../users/types'

export type AuthState =
  | { status: 'unconfigured' }
  | { status: 'loading' }
  | { status: 'signedOut' }
  | { status: 'signedIn'; user: User; profile: UserProfile | null; profileError: string | null }

const AuthContext = createContext<AuthState>({ status: 'loading' })

export function AuthProvider({ children }: { children: ReactNode }) {
  const configured = isFirebaseConfigured()
  const [user, setUser] = useState<User | null | undefined>(undefined)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [profileLoaded, setProfileLoaded] = useState(false)
  const [profileError, setProfileError] = useState<string | null>(null)

  // O SDK do Firebase é carregado sob demanda: a página pública não paga esse custo
  // antes de desenhar. Enquanto ele não chega, o estado é "carregando".
  useEffect(() => {
    if (!configured) return
    let cancelled = false
    let unsubscribe: (() => void) | undefined
    void import('./authService').then((service) => {
      if (!cancelled) unsubscribe = service.subscribeAuth(setUser)
    })
    return () => {
      cancelled = true
      unsubscribe?.()
    }
  }, [configured])

  const uid = user?.uid
  useEffect(() => {
    if (!uid) return
    // Recomeça a cada conta: nada do perfil anterior pode vazar para a nova sessão.
    setProfile(null)
    setProfileLoaded(false)
    setProfileError(null)
    let cancelled = false
    let unsubscribe: (() => void) | undefined
    void import('../users/userService').then((service) => {
      if (cancelled) return
      unsubscribe = service.subscribeProfile(
        uid,
        (next) => {
          setProfile(next)
          setProfileLoaded(true)
        },
        () => {
          setProfileError('Não foi possível carregar seu perfil.')
          setProfileLoaded(true)
        },
      )
    })
    return () => {
      cancelled = true
      unsubscribe?.()
    }
  }, [uid])

  const state = useMemo<AuthState>(() => {
    if (!configured) return { status: 'unconfigured' }
    if (user === undefined) return { status: 'loading' }
    if (user === null) return { status: 'signedOut' }
    // Enquanto o perfil não chegou, a sessão conta como "carregando".
    if (!profileLoaded) return { status: 'loading' }
    return { status: 'signedIn', user, profile, profileError }
  }, [configured, user, profile, profileLoaded, profileError])

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthState {
  return useContext(AuthContext)
}
