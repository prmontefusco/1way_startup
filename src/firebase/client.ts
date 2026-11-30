import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, type Auth } from 'firebase/auth'
import { connectFirestoreEmulator, getFirestore, type Firestore } from 'firebase/firestore'
import { firebaseConfig, useEmulators } from './env'

// A configuração web do Firebase identifica o projeto, não é segredo, mas vem do
// ambiente (`.env.local`, ver `.env.example`) para não amarrar o código a um projeto.

interface Services {
  app: FirebaseApp
  auth: Auth
  db: Firestore
}

let services: Services | null = null

/** Inicialização preguiçosa: importar este módulo não abre conexão alguma. */
export function getFirebase(): Services {
  if (services) return services
  const app = getApps().length
    ? getApp()
    : initializeApp({ ...firebaseConfig, apiKey: firebaseConfig.apiKey ?? 'demo-key' })
  const auth = getAuth(app)
  const db = getFirestore(app)
  if (useEmulators) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    connectFirestoreEmulator(db, '127.0.0.1', 8085)
  }
  services = { app, auth, db }
  return services
}
