// Servidor estático mínimo, sem dependências, para o Firebase App Hosting (Cloud Run).
//
// O App Hosting executa um servidor Node (`npm start`) e espera que ele escute na porta
// da variável PORT. As páginas públicas têm HTML pré-renderizado em `dist/`;
// rotas de conta usam app.html com noindex e endereços desconhecidos respondem 404.
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { dirname, extname, join, normalize, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
}

const COMPRESSIBLE = /^(text\/|application\/json|image\/svg)/

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
}

/** Cria o servidor para a pasta `root`. Exportado para os testes. */
export function createAppServer(root) {
  const base = resolve(root)
  const gzipCache = new Map()
  const appPaths = new Set([
    '/conta',
    '/entrar',
    '/cadastro',
    '/recuperar-senha',
    '/admin/usuarios',
  ])

  async function readFileIfFile(path) {
    try {
      const info = await stat(path)
      return info.isFile() ? await readFile(path) : null
    } catch {
      return null
    }
  }

  return createServer(async (req, res) => {
    const send = (status, headers, body) => {
      res.writeHead(status, { ...SECURITY_HEADERS, ...headers })
      res.end(req.method === 'HEAD' ? undefined : body)
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return send(
        405,
        { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' },
        'Método não permitido',
      )
    }

    let pathname
    try {
      pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname)
    } catch {
      return send(400, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Requisição inválida')
    }
    if (pathname.includes('\0')) {
      return send(400, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Requisição inválida')
    }
    if (
      pathname === '/index.html' ||
      pathname === '/app.html' ||
      pathname === '/404.html' ||
      pathname === '/seo-routes.json'
    ) {
      return send(
        404,
        { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
        'Não encontrado',
      )
    }
    if (pathname !== '/' && pathname.endsWith('/')) {
      const url = new URL(req.url, 'http://localhost')
      return send(301, { Location: url.pathname.replace(/\/+$/, '') + url.search }, '')
    }

    // Nunca sair de `dist/`: resolve o caminho e confere que continua dentro da pasta.
    const candidate = resolve(join(base, normalize(pathname)))
    const inside = candidate === base || candidate.startsWith(base + sep)

    let file = inside ? candidate : null
    let body = file ? await readFileIfFile(file) : null
    let isFallback = false
    let status = 200
    let noindex = false

    if (!body && file && !extname(pathname)) {
      const index = join(file, 'index.html')
      body = await readFileIfFile(index)
      if (body) file = index
    }

    if (!body) {
      // Recursos inexistentes e rotas desconhecidas devem responder 404 real.
      if (extname(pathname)) {
        return send(404, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Não encontrado')
      }
      const isApp = appPaths.has(pathname)
      noindex = isApp || pathname !== '/'
      status = isApp || pathname === '/' ? 200 : 404
      file = join(base, isApp ? 'app.html' : pathname === '/' ? 'index.html' : '404.html')
      body = await readFileIfFile(file)
      // Mantém compatibilidade com builds antigos e fixtures sem pré-renderização.
      if (!body) {
        file = join(base, 'index.html')
        body = await readFileIfFile(file)
      }
      isFallback = true
    }
    if (!body) {
      return send(
        503,
        { 'Content-Type': 'text/plain; charset=utf-8' },
        'Site ainda não foi gerado (rode npm run build)',
      )
    }

    const type = TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream'
    const isAsset = !isFallback && file.includes(`${sep}assets${sep}`)
    const headers = {
      'Content-Type': type,
      // Arquivos em /assets têm hash no nome: podem ficar em cache para sempre.
      'Cache-Control': isAsset ? 'public, max-age=31536000, immutable' : 'no-cache',
      Vary: 'Accept-Encoding',
      ...(noindex ? { 'X-Robots-Tag': 'noindex, follow' } : {}),
    }

    if (COMPRESSIBLE.test(type) && /\bgzip\b/.test(String(req.headers['accept-encoding'] ?? ''))) {
      let zipped = gzipCache.get(file)
      if (!zipped || zipped.source !== body) {
        zipped = { source: body, data: gzipSync(body) }
        gzipCache.set(file, zipped)
      }
      return send(
        status,
        { ...headers, 'Content-Encoding': 'gzip', 'Content-Length': zipped.data.length },
        zipped.data,
      )
    }
    return send(status, { ...headers, 'Content-Length': body.length }, body)
  })
}

const here = dirname(fileURLToPath(import.meta.url))

// Só sobe a porta quando executado diretamente (`node server.js`), não ao ser importado.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 8080
  createAppServer(join(here, 'dist')).listen(port, '0.0.0.0', () => {
    console.log(`1way escutando na porta ${port}`)
  })
}
