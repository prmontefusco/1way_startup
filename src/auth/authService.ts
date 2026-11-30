import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth'
import { getFirebase } from '../firebase/client'
import { createProfile, profileExists } from '../users/userService'

export const MIN_PASSWORD_LENGTH = 8

export type { User }

export function subscribeAuth(onUser: (user: User | null) => void): () => void {
  return onAuthStateChanged(getFirebase().auth, onUser)
}

/** Cria a conta, o perfil (cliente ativo) e dispara o e-mail de verificação. */
export async function registerWithEmail(name: string, email: string, password: string): Promise<void> {
  const { auth } = getFirebase()
  const displayName = name.trim()
  const credential = await createUserWithEmailAndPassword(auth, email.trim(), password)
  await updateProfile(credential.user, { displayName })
  await createProfile(credential.user.uid, credential.user.email ?? email.trim(), displayName)
  // O e-mail de verificação é "melhor esforço": falhar nele não desfaz o cadastro.
  await sendEmailVerification(credential.user).catch(() => undefined)
}

/**
 * Entra com e-mail e senha. Contas criadas fora do app (ex.: pelo Console do Firebase)
 * não têm perfil: o primeiro acesso cria o perfil de cliente.
 */
export async function signInWithEmail(email: string, password: string): Promise<void> {
  const { auth } = getFirebase()
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password)
  const user = credential.user
  if (!(await profileExists(user.uid))) {
    const fallbackName = user.displayName ?? (user.email ?? '').split('@')[0]
    await createProfile(user.uid, user.email ?? email.trim(), fallbackName)
  }
}

export async function signOutUser(): Promise<void> {
  await signOut(getFirebase().auth)
}

export async function sendResetEmail(email: string): Promise<void> {
  await sendPasswordResetEmail(getFirebase().auth, email.trim())
}

export async function resendVerificationEmail(user: User): Promise<void> {
  await sendEmailVerification(user)
}

/** Mensagens em português, sem revelar se um e-mail existe (evita enumeração de contas). */
export function authErrorMessage(error: unknown): string {
  const code = (error as { code?: string } | null)?.code ?? ''
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/invalid-email':
      return 'E-mail ou senha incorretos.'
    case 'auth/email-already-in-use':
      return 'Não foi possível criar a conta com esse e-mail. Se já tem conta, entre ou recupere a senha.'
    case 'auth/weak-password':
      return `A senha precisa ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`
    case 'auth/too-many-requests':
      return 'Muitas tentativas. Aguarde alguns minutos e tente de novo.'
    case 'auth/network-request-failed':
      return 'Sem conexão com o servidor. Verifique sua internet e tente de novo.'
    case 'permission-denied':
      return 'Sem permissão para concluir esta ação.'
    default:
      return 'Não foi possível concluir. Tente novamente em instantes.'
  }
}
