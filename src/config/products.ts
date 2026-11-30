export type ProductStatus = 'em-desenvolvimento' | 'planejado'

export interface Product {
  id: string
  name: string
  tagline: string
  description: string
  status: ProductStatus
  /** O Titan Core é a base comum: todos os demais módulos são construídos sobre ele. */
  isFoundation: boolean
}

export const STATUS_LABELS: Record<ProductStatus, string> = {
  'em-desenvolvimento': 'Em desenvolvimento',
  planejado: 'Planejado',
}

// Ordem de exibição definida pelo proprietário: Core, Livestock, Asset, Mining, Woods.
export const products: readonly Product[] = [
  {
    id: 'titan-core',
    name: 'Titan Core',
    tagline: 'A base de toda a família Titan',
    description:
      'Núcleo comum: identidade e organizações, regras, decisões e trilha de auditoria compartilhadas por todos os módulos.',
    status: 'em-desenvolvimento',
    isFoundation: true,
  },
  {
    id: 'titan-livestock',
    name: 'Titan Livestock',
    tagline: 'Pecuária',
    description:
      'Gestão, rastreabilidade individual e conformidade sanitária para a pecuária profissional.',
    status: 'em-desenvolvimento',
    isFoundation: false,
  },
  {
    id: 'titan-asset',
    name: 'Titan Asset',
    tagline: 'Manutenção e ativos técnicos',
    description:
      'Manutenção, peças e contratos de sustentação para ativos técnicos complexos, construída sobre o mesmo Titan Core.',
    status: 'planejado',
    isFoundation: false,
  },
  {
    id: 'titan-mining',
    name: 'Titan Mining',
    tagline: 'Mineração',
    description: 'Soluções para o setor de mineração, construídas sobre o mesmo Titan Core.',
    status: 'planejado',
    isFoundation: false,
  },
  {
    id: 'titan-woods',
    name: 'Titan Woods',
    tagline: 'Setor florestal',
    description: 'Soluções para o setor florestal, construídas sobre o mesmo Titan Core.',
    status: 'planejado',
    isFoundation: false,
  },
]
