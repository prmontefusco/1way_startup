// Leitura da configuração do ambiente, SEM importar o SDK do Firebase: assim a página
// institucional pública não carrega o SDK (que é pesado) só para saber se há configuração.
const env = import.meta.env

export const useEmulators = env.VITE_USE_FIREBASE_EMULATORS === 'true'

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: (env.VITE_FIREBASE_PROJECT_ID as string | undefined) ?? 'demo-1way',
  appId: env.VITE_FIREBASE_APP_ID as string | undefined,
}

/** Verdadeiro quando há emulador ligado ou uma configuração real do Firebase. */
export function isFirebaseConfigured(): boolean {
  return useEmulators || Boolean(firebaseConfig.apiKey && firebaseConfig.appId)
}
