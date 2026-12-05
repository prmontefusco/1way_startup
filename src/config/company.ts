// Dados públicos da empresa, exibidos na página institucional (seção "Contato").
// Fonte única: para mudar o que o site mostra, edite só este arquivo.
export const company = {
  name: '1way',
  owner: 'Paulo Roberto Montefusco',
  email: 'prmontefusco@gmail.com',
  phone: '+55 (67) 99275-3760',
  phoneHref: 'tel:+5567992753760',
  whatsappHref: 'https://wa.me/5567992753760',
  address: {
    street: 'Travessa Coronel Atos Pereira da Silveira, 115',
    neighborhood: 'Vila BNH',
    city: 'Ponta Porã',
    state: 'MS',
    zip: '79905-252',
  },
} as const

export function formatAddress(): string {
  const { street, neighborhood, city, state, zip } = company.address
  return `${street}, ${neighborhood}, ${city}/${state} — CEP ${zip}`
}
