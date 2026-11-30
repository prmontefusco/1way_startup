import { defineConfig } from 'vitest/config'

// Testes das regras do Firestore. Rodam contra o emulador (ver `npm run test:rules`).
export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['tests/rules/**/*.test.ts'],
    testTimeout: 20000,
    fileParallelism: false,
  },
})
