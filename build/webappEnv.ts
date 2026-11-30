// No Firebase App Hosting o build recebe `FIREBASE_WEBAPP_CONFIG` (JSON do app Web do projeto,
// injetado pelo sistema). Esta função o converte nas variáveis `VITE_FIREBASE_*` que o app lê,
// assim não é preciso copiar a configuração para o repositório nem para um arquivo .env.
//
// A configuração Web do Firebase identifica o projeto e vai no pacote do navegador de qualquer
// forma; ela NÃO é segredo. Mesmo assim, só a usamos quando ela vem do ambiente.

const MAP = {
  apiKey: 'VITE_FIREBASE_API_KEY',
  authDomain: 'VITE_FIREBASE_AUTH_DOMAIN',
  projectId: 'VITE_FIREBASE_PROJECT_ID',
  appId: 'VITE_FIREBASE_APP_ID',
} as const

export function webappEnvFrom(raw: string | undefined): Record<string, string> {
  if (!raw) return {}
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return {}
  }
  if (typeof parsed !== 'object' || parsed === null) return {}
  const result: Record<string, string> = {}
  for (const [field, variable] of Object.entries(MAP)) {
    const value = (parsed as Record<string, unknown>)[field]
    if (typeof value === 'string' && value) result[variable] = value
  }
  return result
}

/** Preenche `VITE_FIREBASE_*` ainda não definidas, sem sobrescrever o que o ambiente já tem. */
export function applyWebappEnv(env: Record<string, string | undefined>): void {
  for (const [variable, value] of Object.entries(webappEnvFrom(env.FIREBASE_WEBAPP_CONFIG))) {
    if (!env[variable]) env[variable] = value
  }
}
