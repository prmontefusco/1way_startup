export type ProductStatus = 'implementado' | 'em-desenvolvimento' | 'iniciado' | 'planejado'

export interface Product {
  id: string
  name: string
  tagline: string
  description: string
  status: ProductStatus
  /** O Titan Core é a base comum: todos os demais módulos são construídos sobre ele. */
  isFoundation: boolean
  href?: string
  identity: string
}

export const STATUS_LABELS: Record<ProductStatus, string> = {
  implementado: 'Núcleo implementado',
  'em-desenvolvimento': 'Em desenvolvimento',
  planejado: 'Planejado',
  iniciado: 'Desenvolvimento iniciado',
}

// Ordem de exibição definida pelo proprietário: Core, Livestock, Asset, Mining, Woods.
export const products: readonly Product[] = [
  {
    id: 'titan-core',
    href: '/titan-core',
    identity: 'Core',
    name: 'Titan Core',
    tagline: 'A base de toda a família Titan',
    description:
      'Núcleo técnico implementado e validado localmente: identidade, organizações, evidências, regras, decisões e auditoria. Capacidades complementares e prontidão para produção ainda exigem evolução e validação.',
    status: 'implementado',
    isFoundation: true,
  },
  {
    id: 'titan-livestock',
    href: '/livestock',
    identity: 'Livestock',
    name: 'Titan Livestock',
    tagline: 'Pecuária',
    description:
      'Rastreabilidade individual, evidência territorial, conformidade sanitária e elegibilidade por mercado com decisões explicáveis.',
    status: 'em-desenvolvimento',
    isFoundation: false,
  },
  {
    id: 'titan-asset',
    href: '/asset',
    identity: 'Asset',
    name: 'Titan Asset',
    tagline: 'Aeroespacial, veículos militares e montadoras',
    description:
      'Desenvolvimento já iniciado: ativos e configurações, peças, estoque, reservas, ordens de serviço e contratos de sustentação. Evolução em pausa para concentrar o foco atual no Livestock.',
    status: 'iniciado',
    isFoundation: false,
  },
  {
    id: 'titan-mining',
    identity: 'Mining',
    name: 'Titan Mining',
    tagline: 'Mineração',
    description:
      'Da origem mineral aos lotes e suas transformações: possibilidade de conectar procedência, movimentações, documentos e critérios de compra em uma trilha auditável. Aplicação planejada, com escopo ainda a validar.',
    status: 'planejado',
    isFoundation: false,
  },
  {
    id: 'titan-woods',
    identity: 'Woods',
    name: 'Titan Woods',
    tagline: 'Setor florestal',
    description:
      'Da origem florestal à madeira comercializada: possibilidade de relacionar área de origem, cadeia de custódia, transformação e documentação em dossiês verificáveis. Aplicação planejada, com escopo ainda a validar.',
    status: 'planejado',
    isFoundation: false,
  },
]
