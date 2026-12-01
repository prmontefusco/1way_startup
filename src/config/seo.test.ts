import { describe, expect, it } from 'vitest'
import { APP_PATHS, getSeo, publicPaths, renderSeoHead, serializeJsonLd, SITE_URL } from './seo'

describe('metadados de busca', () => {
  it('usa o domínio oficial, com títulos e descrições distintos para cada página pública', () => {
    expect(new Set(publicPaths.map((path) => getSeo(path).title)).size).toBe(publicPaths.length)
    expect(new Set(publicPaths.map((path) => getSeo(path).description)).size).toBe(
      publicPaths.length,
    )
    for (const path of publicPaths) {
      const seo = getSeo(path)
      expect(seo.indexable).toBe(true)
      expect(seo.url).toBe(`${SITE_URL}${path}`)
      expect(seo.image).toMatch(/^https:\/\/1way\.com\.br\//)
      expect(renderSeoHead(path).match(/rel="canonical"/g)).toHaveLength(1)
    }
  })
  it('não indexa acesso, contas, administração ou páginas inexistentes', () => {
    for (const path of [...APP_PATHS, '/inexistente']) {
      expect(getSeo(path).robots).toBe('noindex, follow')
      expect(renderSeoHead(path)).not.toContain('rel="canonical"')
      expect(renderSeoHead(path)).not.toContain('application/ld+json')
    }
  })
  it('normaliza a URL e mantém dados estruturados sem preço ou avaliações inventadas', () => {
    const seo = getSeo('/asset/')
    expect(seo.url).toBe('https://1way.com.br/asset')
    expect(seo.structuredData['@graph'].some((node) => node['@type'] === 'BreadcrumbList')).toBe(
      true,
    )
    expect(JSON.stringify(seo.structuredData)).not.toMatch(/aggregateRating|offers/)
    expect(serializeJsonLd({ text: '</script>' })).not.toContain('</script>')
  })
})
