import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { createServer } from 'vite'

const root = process.cwd()
const dist = resolve(root, 'dist')
const template = await readFile(join(dist, 'index.html'), 'utf8')
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { render, publicPaths, SITE_URL, renderSeoHead } = await vite.ssrLoadModule(
    '/src/entry-prerender.tsx',
  )
  const document = (path, content = '') =>
    template
      .replace('<!--seo-head-->', renderSeoHead(path))
      .replace(
        '<div id="root"></div>',
        `<div id="root"${content ? ' data-prerendered="true"' : ''}>${content}</div>`,
      )
  await writeFile(join(dist, 'app.html'), document('/entrar'))
  for (const path of publicPaths) {
    const directory = path === '/' ? dist : join(dist, path.slice(1))
    await mkdir(directory, { recursive: true })
    await writeFile(join(directory, 'index.html'), document(path, render(path)))
  }
  await writeFile(
    join(dist, '404.html'),
    document('/pagina-inexistente', render('/pagina-inexistente')),
  )
  await writeFile(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${publicPaths.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n')}\n</urlset>\n`,
  )
  // Deixa páginas noindex acessíveis ao robô para que ele consiga ler a diretiva.
  await writeFile(
    join(dist, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  )
  console.log(
    `SEO: ${publicPaths.length} páginas pré-renderizadas, sitemap, robots.txt e página 404 gerados.`,
  )
} finally {
  await vite.close()
}
