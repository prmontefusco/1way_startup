// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { applyWebappEnv, webappEnvFrom } from './webappEnv'

const config = JSON.stringify({
  apiKey: 'chave-publica-de-teste',
  authDomain: 'projeto.firebaseapp.com',
  projectId: 'projeto',
  appId: '1:123:web:abc',
  storageBucket: 'ignorado',
  messagingSenderId: 'ignorado',
})

describe('webappEnvFrom', () => {
  it('converte a configuração do App Hosting nas variáveis VITE_FIREBASE_*', () => {
    expect(webappEnvFrom(config)).toEqual({
      VITE_FIREBASE_API_KEY: 'chave-publica-de-teste',
      VITE_FIREBASE_AUTH_DOMAIN: 'projeto.firebaseapp.com',
      VITE_FIREBASE_PROJECT_ID: 'projeto',
      VITE_FIREBASE_APP_ID: '1:123:web:abc',
    })
  })

  it.each([undefined, '', 'isto não é json', 'null', '"texto"', '[]'])('ignora entrada inválida: %s', (raw) => {
    expect(webappEnvFrom(raw)).toEqual({})
  })

  it('ignora campos vazios ou que não são texto', () => {
    expect(webappEnvFrom(JSON.stringify({ apiKey: '', projectId: 7, appId: 'x' }))).toEqual({
      VITE_FIREBASE_APP_ID: 'x',
    })
  })
})

describe('applyWebappEnv', () => {
  it('preenche o ambiente a partir de FIREBASE_WEBAPP_CONFIG', () => {
    const env: Record<string, string | undefined> = { FIREBASE_WEBAPP_CONFIG: config }
    applyWebappEnv(env)
    expect(env.VITE_FIREBASE_PROJECT_ID).toBe('projeto')
    expect(env.VITE_FIREBASE_APP_ID).toBe('1:123:web:abc')
  })

  it('não sobrescreve o que já foi definido explicitamente', () => {
    const env: Record<string, string | undefined> = {
      FIREBASE_WEBAPP_CONFIG: config,
      VITE_FIREBASE_PROJECT_ID: 'meu-projeto',
    }
    applyWebappEnv(env)
    expect(env.VITE_FIREBASE_PROJECT_ID).toBe('meu-projeto')
    expect(env.VITE_FIREBASE_APP_ID).toBe('1:123:web:abc')
  })

  it('sem a variável, não mexe em nada', () => {
    const env: Record<string, string | undefined> = {}
    applyWebappEnv(env)
    expect(env).toEqual({})
  })
})
