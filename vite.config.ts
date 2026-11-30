/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { applyWebappEnv } from './build/webappEnv'

// No Firebase App Hosting, a configuração do app Web chega pela variável FIREBASE_WEBAPP_CONFIG.
applyWebappEnv(process.env)

export default defineConfig({
  plugins: [react()],
  server: { port: 5174 },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'tests/server/**/*.test.ts', 'build/**/*.test.ts'],
  },
})
