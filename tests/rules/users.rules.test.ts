import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing'
import { doc, getDoc, getDocs, collection, serverTimestamp, setDoc, updateDoc, deleteDoc } from 'firebase/firestore'
import { readFileSync } from 'node:fs'
import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest'

// Roda contra o emulador do Firestore: `npm run test:rules`.
let env: RulesTestEnvironment

const base = { displayName: 'Fulano', createdAt: new Date('2026-01-01'), updatedAt: new Date('2026-01-01') }

async function seed() {
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore()
    const profiles = {
      admin: { role: 'admin', status: 'active', email: 'admin@1way.test' },
      admin2: { role: 'admin', status: 'active', email: 'admin2@1way.test' },
      suspendedAdmin: { role: 'admin', status: 'suspended', email: 'sa@1way.test' },
      staff: { role: 'staff', status: 'active', email: 'staff@1way.test' },
      cliente: { role: 'customer', status: 'active', email: 'cliente@1way.test' },
      outro: { role: 'customer', status: 'active', email: 'outro@1way.test' },
      suspenso: { role: 'customer', status: 'suspended', email: 'suspenso@1way.test' },
    }
    for (const [uid, p] of Object.entries(profiles)) {
      await setDoc(doc(db, 'users', uid), { uid, ...base, ...p })
    }
  })
}

const as = (uid: string, email = `${uid}@1way.test`) =>
  env.authenticatedContext(uid, { email }).firestore()

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-1way',
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  })
})

afterAll(async () => {
  await env.cleanup()
})

beforeEach(async () => {
  await env.clearFirestore()
  await seed()
})

describe('leitura de perfis', () => {
  it('visitante sem login não lê nada', async () => {
    const db = env.unauthenticatedContext().firestore()
    await assertFails(getDoc(doc(db, 'users', 'cliente')))
    await assertFails(getDocs(collection(db, 'users')))
  })

  it('cliente lê o próprio perfil, mas não o de outra pessoa nem a lista', async () => {
    const db = as('cliente')
    await assertSucceeds(getDoc(doc(db, 'users', 'cliente')))
    await assertFails(getDoc(doc(db, 'users', 'outro')))
    await assertFails(getDocs(collection(db, 'users')))
  })

  it('conta suspensa ainda lê o próprio perfil (para a tela explicar a situação)', async () => {
    await assertSucceeds(getDoc(doc(as('suspenso'), 'users', 'suspenso')))
  })

  it('administrador ativo lê qualquer perfil e a lista', async () => {
    const db = as('admin')
    await assertSucceeds(getDoc(doc(db, 'users', 'cliente')))
    await assertSucceeds(getDocs(collection(db, 'users')))
  })

  it('administrador suspenso perde o acesso de administrador', async () => {
    const db = as('suspendedAdmin')
    await assertFails(getDoc(doc(db, 'users', 'cliente')))
    await assertFails(getDocs(collection(db, 'users')))
  })

  it('staff não é administrador', async () => {
    await assertFails(getDocs(collection(as('staff'), 'users')))
  })
})

describe('autocadastro', () => {
  const novo = (over: Record<string, unknown> = {}) => ({
    uid: 'novo',
    email: 'novo@1way.test',
    displayName: 'Novo',
    role: 'customer',
    status: 'active',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    ...over,
  })

  it('cria o próprio perfil como cliente ativo', async () => {
    await assertSucceeds(setDoc(doc(as('novo'), 'users', 'novo'), novo()))
  })

  it('não cria perfil já como administrador nem como staff', async () => {
    await assertFails(setDoc(doc(as('novo'), 'users', 'novo'), novo({ role: 'admin' })))
    await assertFails(setDoc(doc(as('novo'), 'users', 'novo'), novo({ role: 'staff' })))
  })

  it('não cria perfil suspenso nem em nome de outra pessoa', async () => {
    await assertFails(setDoc(doc(as('novo'), 'users', 'novo'), novo({ status: 'suspended' })))
    await assertFails(setDoc(doc(as('novo'), 'users', 'alheio'), novo({ uid: 'alheio' })))
  })

  it('o e-mail do perfil precisa ser o da conta autenticada', async () => {
    await assertFails(setDoc(doc(as('novo'), 'users', 'novo'), novo({ email: 'outro@x.test' })))
  })

  it('recusa campos extras e datas forjadas', async () => {
    await assertFails(setDoc(doc(as('novo'), 'users', 'novo'), novo({ plano: 'premium' })))
    await assertFails(setDoc(doc(as('novo'), 'users', 'novo'), novo({ createdAt: new Date('2020-01-01') })))
  })

  it('visitante sem login não cria perfil', async () => {
    const db = env.unauthenticatedContext().firestore()
    await assertFails(setDoc(doc(db, 'users', 'novo'), novo()))
  })

  it('não recria (sobrescreve) um perfil que já existe', async () => {
    await assertFails(setDoc(doc(as('cliente'), 'users', 'cliente'), novo({ uid: 'cliente', email: 'cliente@1way.test' })))
  })
})

describe('edição do próprio perfil', () => {
  it('altera o próprio nome', async () => {
    await assertSucceeds(
      updateDoc(doc(as('cliente'), 'users', 'cliente'), { displayName: 'Novo nome', updatedAt: serverTimestamp() }),
    )
  })

  it('não altera o próprio papel nem a própria situação', async () => {
    const ref = doc(as('cliente'), 'users', 'cliente')
    await assertFails(updateDoc(ref, { role: 'admin', updatedAt: serverTimestamp() }))
    await assertFails(updateDoc(ref, { status: 'active', role: 'staff', updatedAt: serverTimestamp() }))
  })

  it('administrador também não se promove nem se rebaixa', async () => {
    const ref = doc(as('admin'), 'users', 'admin')
    await assertFails(updateDoc(ref, { role: 'customer', updatedAt: serverTimestamp() }))
    await assertFails(updateDoc(ref, { status: 'suspended', updatedAt: serverTimestamp() }))
  })

  it('conta suspensa não altera nada', async () => {
    await assertFails(
      updateDoc(doc(as('suspenso'), 'users', 'suspenso'), { displayName: 'x', updatedAt: serverTimestamp() }),
    )
  })

  it('não altera o perfil de outra pessoa', async () => {
    await assertFails(
      updateDoc(doc(as('cliente'), 'users', 'outro'), { displayName: 'x', updatedAt: serverTimestamp() }),
    )
  })
})

describe('gestão por administrador', () => {
  it('muda o papel e suspende outra pessoa', async () => {
    const ref = doc(as('admin'), 'users', 'cliente')
    await assertSucceeds(updateDoc(ref, { role: 'staff', updatedAt: serverTimestamp() }))
    await assertSucceeds(updateDoc(ref, { status: 'suspended', updatedAt: serverTimestamp() }))
  })

  it('promove outra pessoa a administrador', async () => {
    await assertSucceeds(
      updateDoc(doc(as('admin'), 'users', 'cliente'), { role: 'admin', updatedAt: serverTimestamp() }),
    )
  })

  it('não altera o nome nem o e-mail de outra pessoa', async () => {
    const ref = doc(as('admin'), 'users', 'cliente')
    await assertFails(updateDoc(ref, { displayName: 'x', updatedAt: serverTimestamp() }))
    await assertFails(updateDoc(ref, { email: 'x@x.test', updatedAt: serverTimestamp() }))
  })

  it('recusa papel ou situação inválidos', async () => {
    const ref = doc(as('admin'), 'users', 'cliente')
    await assertFails(updateDoc(ref, { role: 'dono', updatedAt: serverTimestamp() }))
    await assertFails(updateDoc(ref, { status: 'banido', updatedAt: serverTimestamp() }))
  })

  it('staff, cliente e administrador suspenso não gerenciam ninguém', async () => {
    for (const uid of ['staff', 'cliente', 'suspendedAdmin']) {
      await assertFails(
        updateDoc(doc(as(uid), 'users', 'outro'), { role: 'admin', updatedAt: serverTimestamp() }),
      )
    }
  })

  it('ninguém apaga perfis, nem administrador', async () => {
    await assertFails(deleteDoc(doc(as('admin'), 'users', 'cliente')))
    await assertFails(deleteDoc(doc(as('cliente'), 'users', 'cliente')))
  })
})

describe('demais coleções', () => {
  it('ficam negadas até alguém liberá-las de propósito', async () => {
    const db = as('admin')
    await assertFails(getDoc(doc(db, 'clientes', 'x')))
    await assertFails(setDoc(doc(db, 'assinaturas', 'x'), { a: 1 }))
  })
})
