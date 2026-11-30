import { describe, expect, it } from 'vitest'
import { company, formatAddress } from './company'
import { products } from './products'

describe('produtos', () => {
  it('lista os cinco softwares na ordem definida pelo proprietário', () => {
    expect(products.map((p) => p.name)).toEqual([
      'Titan Core',
      'Titan Livestock',
      'Titan Asset',
      'Titan Mining',
      'Titan Woods',
    ])
  })

  it('só o Titan Core é a base comum', () => {
    expect(products.filter((p) => p.isFoundation).map((p) => p.name)).toEqual(['Titan Core'])
  })

  it('Asset, Mining e Woods constam como planejados, não como disponíveis', () => {
    const planned = products.filter((p) => p.status === 'planejado').map((p) => p.name)
    expect(planned).toEqual(['Titan Asset', 'Titan Mining', 'Titan Woods'])
  })

  it('ids são únicos', () => {
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length)
  })
})

describe('empresa', () => {
  it('monta o endereço completo', () => {
    expect(formatAddress()).toBe(
      'Travessa Coronel Atos Pereira da Silveira, 115, Vila BNH, Ponta Porã/MS — CEP 79905-252',
    )
  })

  it('o link de telefone usa só dígitos e o código do país', () => {
    expect(company.phoneHref).toBe('tel:+5567991753760')
  })
})
