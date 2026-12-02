import { company } from './company'

export const SITE_URL = 'https://1way.com.br'
export const PUBLIC_PAGES = {
  '/': {
    title: '1way | Titan: plataforma de confiança e decisões auditáveis',
    description:
      'Conheça a 1way e o Titan: evidências, rastreabilidade e regras conectadas para apoiar decisões auditáveis. Titan Core, Livestock e Asset.',
    name: 'Início',
    image: '/images/1way-logo.png',
  },
  '/titan-core': {
    title: 'Titan Core | Evidências, regras e decisões auditáveis — 1way',
    description:
      'Conheça o núcleo técnico do Titan: identidade, evidências, políticas versionadas, auditoria e dossiês verificáveis para apoiar decisões com confiança.',
    name: 'Titan Core',
    image: '/images/titan-emblem-transparent.png',
  },
  '/livestock': {
    title: 'Titan Livestock | Rastreabilidade pecuária e conformidade',
    description:
      'Conheça o Titan Livestock: rastreabilidade bovina, sanidade, evidência territorial e elegibilidade por mercado. Protótipo em desenvolvimento pela 1way.',
    name: 'Titan Livestock',
    image: '/images/titan-livestock.webp',
  },
  '/asset': {
    title: 'Titan Asset | Ativos técnicos, manutenção e sustentação',
    description:
      'Conheça o Titan Asset: ativos, configurações, peças e contratos de sustentação. Aplicações propostas em aeroespacial, veículos militares e montadoras.',
    name: 'Titan Asset',
    image: '/images/titan-emblem-transparent.png',
  },
  '/verticais': {
    title: 'Verticais Titan | Livestock, Asset, Mining e Woods — 1way',
    description:
      'Explore as verticais do Titan e possibilidades em café, açaí, logística, saúde e setor público. Uma base comum de evidências para diferentes cadeias.',
    name: 'Verticais',
    image: '/images/1way-logo.png',
  },
  '/sobre': {
    title: 'Sobre a 1way | História do Titan e contato',
    description:
      'Conheça a história da 1way e do Titan, projeto concebido em fevereiro de 2026. Veja o estágio de desenvolvimento e fale com Paulo Roberto Montefusco.',
    name: 'Sobre e contato',
    image: '/images/1way-logo.png',
  },
  '/portfolio': {
    title: 'Portfólio 1way | CVLIVRE, 1Way English, fila digital e Titan',
    description:
      'Conheça os projetos da 1way: CVLIVRE ativo, 1Way English em validação, fila digital em desenvolvimento e a plataforma de confiança Titan.',
    name: 'Portfólio',
    image: '/images/1way-logo.png',
  },
  '/privacidade': {
    title: 'Política de privacidade | 1way',
    description:
      'Saiba como a 1way trata dados de cadastro e acesso, para quais finalidades e como entrar em contato sobre privacidade.',
    name: 'Privacidade',
    image: '/images/1way-logo.png',
  },
} as const

export const APP_PATHS = ['/entrar', '/cadastro', '/recuperar-senha', '/conta', '/admin/usuarios']
export const publicPaths = Object.keys(PUBLIC_PAGES)

export function getSeo(pathname: string) {
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  const page = PUBLIC_PAGES[path as keyof typeof PUBLIC_PAGES]
  const indexable = Boolean(page)
  const title =
    page?.title ??
    (APP_PATHS.includes(path) ? 'Acesso à conta | 1way' : 'Página não encontrada | 1way')
  const description = page?.description ?? 'Área de acesso da plataforma 1way.'
  const url = `${SITE_URL}${path}`
  const image = `${SITE_URL}${page?.image ?? '/images/1way-logo.png'}`
  const graph: Record<string, unknown>[] = indexable
    ? [
        {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: company.name,
          url: `${SITE_URL}/`,
          logo: `${SITE_URL}/images/1way-logo.png`,
          email: company.email,
          telephone: company.phone,
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: '1way',
          alternateName: '1way Titan',
          url: `${SITE_URL}/`,
          inLanguage: 'pt-BR',
          publisher: { '@id': `${SITE_URL}/#organization` },
        },
        {
          '@type': path === '/sobre' ? 'AboutPage' : 'WebPage',
          '@id': `${url}#webpage`,
          url,
          name: title,
          description,
          inLanguage: 'pt-BR',
          isPartOf: { '@id': `${SITE_URL}/#website` },
        },
      ]
    : []
  if (indexable && path !== '/')
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: page.name, item: url },
      ],
    })
  return {
    title,
    description,
    url,
    image,
    indexable,
    robots: indexable ? 'index, follow, max-image-preview:large' : 'noindex, follow',
    structuredData: { '@context': 'https://schema.org', '@graph': graph },
  }
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

export function renderSeoHead(pathname: string) {
  const seo = getSeo(pathname)
  const escape = (value: string) =>
    value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const meta = (name: string, content: string, property = false) =>
    `<meta data-seo ${property ? 'property' : 'name'}="${name}" content="${escape(content)}" />`
  return [
    `<title data-seo>${escape(seo.title)}</title>`,
    meta('description', seo.description),
    meta('robots', seo.robots),
    ...(seo.indexable ? [`<link data-seo rel="canonical" href="${escape(seo.url)}" />`] : []),
    meta('og:type', 'website', true),
    meta('og:site_name', '1way', true),
    meta('og:locale', 'pt_BR', true),
    meta('og:title', seo.title, true),
    meta('og:description', seo.description, true),
    meta('og:url', seo.url, true),
    meta('og:image', seo.image, true),
    meta('og:image:alt', '1way — Plataforma Titan', true),
    meta('twitter:card', 'summary_large_image'),
    meta('twitter:title', seo.title),
    meta('twitter:description', seo.description),
    meta('twitter:image', seo.image),
    ...(seo.indexable
      ? [
          `<script data-seo type="application/ld+json">${serializeJsonLd(seo.structuredData)}</script>`,
        ]
      : []),
  ].join('\n')
}
