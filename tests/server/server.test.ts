// @vitest-environment node
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { gunzipSync } from 'node:zlib'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createAppServer } from '../../server.js'

let root: string
let outside: string
let server: ReturnType<typeof createAppServer>
let base: string

beforeAll(async () => {
  root = mkdtempSync(join(tmpdir(), '1way-dist-'))
  outside = join(root, '..', 'segredo-fora-do-dist.txt')
  writeFileSync(outside, 'NÃO DEVE SAIR')
  writeFileSync(join(root, 'index.html'), '<!doctype html><title>1way</title><div id="root"></div>')
  mkdirSync(join(root, 'assets'))
  writeFileSync(join(root, 'assets', 'app-abc123.js'), 'console.log("ok")'.repeat(50))
  writeFileSync(join(root, 'robots.txt'), 'User-agent: *')
  writeFileSync(join(root, 'sitemap.xml'), '<?xml version="1.0"?><urlset></urlset>')
  mkdirSync(join(root, 'asset'))
  writeFileSync(join(root, 'asset', 'index.html'), '<title>Titan Asset</title><h1>Titan Asset</h1>')
  writeFileSync(
    join(root, 'app.html'),
    '<meta name="robots" content="noindex"><div id="root"></div>',
  )
  writeFileSync(join(root, '404.html'), '<h1>Página não encontrada</h1>')
  server = createAppServer(root)
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
})

afterAll(async () => {
  await new Promise((resolve) => server.close(resolve))
  rmSync(root, { recursive: true, force: true })
  rmSync(outside, { force: true })
})

describe('servidor estático do App Hosting', () => {
  it('serve a página inicial', async () => {
    const res = await fetch(`${base}/`)
    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toContain('text/html')
    expect(await res.text()).toContain('<div id="root">')
  })

  it.each(['/conta', '/entrar', '/admin/usuarios'])(
    'rota de conta %s usa shell sem indexação',
    async (path) => {
      const res = await fetch(`${base}${path}`)
      expect(res.status).toBe(200)
      expect(res.headers.get('x-robots-tag')).toContain('noindex')
      expect(await res.text()).toContain('<div id="root">')
    },
  )

  it('entrega HTML próprio da página pública sem depender de JavaScript', async () => {
    const res = await fetch(`${base}/asset`)
    expect(res.status).toBe(200)
    expect(await res.text()).toContain('<h1>Titan Asset</h1>')
    expect(res.headers.get('x-robots-tag')).toBeNull()
  })

  it('rota desconhecida responde 404 real, sem cair na página inicial', async () => {
    const res = await fetch(`${base}/rota/que/nao/existe`)
    expect(res.status).toBe(404)
    expect(res.headers.get('x-robots-tag')).toContain('noindex')
    expect(await res.text()).toContain('Página não encontrada')
  })

  it('normaliza a barra final preservando a query', async () => {
    const res = await fetch(`${base}/asset/?origem=teste`, { redirect: 'manual' })
    expect(res.status).toBe(301)
    expect(res.headers.get('location')).toBe('/asset?origem=teste')
  })

  it('serve o sitemap como XML', async () => {
    const res = await fetch(`${base}/sitemap.xml`)
    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toContain('application/xml')
  })

  it('arquivo com extensão inexistente é 404, não index.html', async () => {
    const res = await fetch(`${base}/assets/nao-existe.js`)
    expect(res.status).toBe(404)
  })

  it('assets com hash ficam em cache longo; o index.html nunca', async () => {
    const asset = await fetch(`${base}/assets/app-abc123.js`)
    expect(asset.headers.get('cache-control')).toContain('immutable')
    expect(asset.headers.get('content-type')).toContain('text/javascript')
    const index = await fetch(`${base}/`)
    expect(index.headers.get('cache-control')).toBe('no-cache')
  })

  it('comprime com gzip quando o navegador aceita, e o conteúdo é o mesmo', async () => {
    const res = await fetch(`${base}/assets/app-abc123.js`, {
      headers: { 'accept-encoding': 'gzip' },
    })
    // O fetch do Node descomprime sozinho; conferimos pelo cabeçalho e pelo tamanho enviado.
    const raw = await new Promise<Buffer>((resolve, reject) => {
      import('node:http').then(({ get }) =>
        get(`${base}/assets/app-abc123.js`, { headers: { 'accept-encoding': 'gzip' } }, (r) => {
          expect(r.headers['content-encoding']).toBe('gzip')
          const chunks: Buffer[] = []
          r.on('data', (c) => chunks.push(c))
          r.on('end', () => resolve(Buffer.concat(chunks)))
        }).on('error', reject),
      )
    })
    expect(gunzipSync(raw).toString()).toBe('console.log("ok")'.repeat(50))
    expect(await res.text()).toBe('console.log("ok")'.repeat(50))
  })

  it('não sai da pasta dist (path traversal)', async () => {
    for (const path of [
      '/../segredo-fora-do-dist.txt',
      '/%2e%2e/segredo-fora-do-dist.txt',
      '/..%2fsegredo-fora-do-dist.txt',
    ]) {
      const res = await fetch(`${base}${path}`)
      expect(await res.text()).not.toContain('NÃO DEVE SAIR')
    }
  })

  it('só aceita GET e HEAD', async () => {
    const res = await fetch(`${base}/`, { method: 'POST' })
    expect(res.status).toBe(405)
    expect(res.headers.get('allow')).toBe('GET, HEAD')
  })

  it('envia cabeçalhos de segurança', async () => {
    const res = await fetch(`${base}/`)
    expect(res.headers.get('x-content-type-options')).toBe('nosniff')
    expect(res.headers.get('x-frame-options')).toBe('DENY')
    expect(res.headers.get('referrer-policy')).toBe('strict-origin-when-cross-origin')
  })

  it('responde 503 claro quando o site ainda não foi gerado', async () => {
    const empty = mkdtempSync(join(tmpdir(), '1way-empty-'))
    const bare = createAppServer(empty)
    await new Promise<void>((resolve) => bare.listen(0, '127.0.0.1', resolve))
    try {
      const res = await fetch(`http://127.0.0.1:${(bare.address() as AddressInfo).port}/`)
      expect(res.status).toBe(503)
    } finally {
      await new Promise((resolve) => bare.close(resolve))
      rmSync(empty, { recursive: true, force: true })
    }
  })
})
