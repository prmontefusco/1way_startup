import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type DocumentData,
  type DocumentSnapshot,
  type Timestamp,
} from 'firebase/firestore'
import { getFirebase } from '../firebase/client'
import { USER_ROLES, USER_STATUSES, type UserAccess, type UserProfile } from './types'

const USERS = 'users'
const LIST_LIMIT = 200

function toDate(value: unknown): Date | null {
  return value && typeof (value as Timestamp).toDate === 'function' ? (value as Timestamp).toDate() : null
}

/** Converte o documento do Firestore em perfil, recusando dados fora do esperado. */
export function toProfile(snapshot: DocumentSnapshot<DocumentData>): UserProfile | null {
  const data = snapshot.data()
  if (!data) return null
  const role = USER_ROLES.find((r) => r === data.role)
  const status = USER_STATUSES.find((s) => s === data.status)
  if (!role || !status || typeof data.email !== 'string') return null
  return {
    uid: snapshot.id,
    email: data.email,
    displayName: typeof data.displayName === 'string' ? data.displayName : '',
    role,
    status,
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  }
}

/** Cria o PRÓPRIO perfil, sempre como cliente ativo (as regras do Firestore exigem isso). */
export async function createProfile(uid: string, email: string, displayName: string): Promise<void> {
  const { db } = getFirebase()
  await setDoc(doc(db, USERS, uid), {
    uid,
    email,
    displayName,
    role: 'customer',
    status: 'active',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function profileExists(uid: string): Promise<boolean> {
  const { db } = getFirebase()
  return (await getDoc(doc(db, USERS, uid))).exists()
}

/** Acompanha o perfil em tempo real. `null` significa que o documento não existe. */
export function subscribeProfile(
  uid: string,
  onProfile: (profile: UserProfile | null) => void,
  onError: (error: Error) => void,
): () => void {
  const { db } = getFirebase()
  return onSnapshot(
    doc(db, USERS, uid),
    (snapshot) => onProfile(toProfile(snapshot)),
    (error) => onError(error),
  )
}

export async function updateOwnDisplayName(uid: string, displayName: string): Promise<void> {
  const { db } = getFirebase()
  await updateDoc(doc(db, USERS, uid), { displayName: displayName.trim(), updatedAt: serverTimestamp() })
}

/** Só administradores ativos conseguem listar (as regras do Firestore garantem). */
export async function listUsers(): Promise<UserProfile[]> {
  const { db } = getFirebase()
  const result = await getDocs(query(collection(db, USERS), orderBy('createdAt', 'desc'), limit(LIST_LIMIT)))
  return result.docs.map(toProfile).filter((p): p is UserProfile => p !== null)
}

/** Só administradores ativos, e nunca o próprio perfil (as regras do Firestore garantem). */
export async function updateUserAccess(uid: string, access: UserAccess): Promise<void> {
  const { db } = getFirebase()
  await updateDoc(doc(db, USERS, uid), {
    role: access.role,
    status: access.status,
    updatedAt: serverTimestamp(),
  })
}
