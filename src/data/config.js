// Datos de contacto y reglas del negocio (valores de ejemplo editables).

export const BUSINESS = {
  name: 'Ñukanchik Coffee',
  whatsapp: '593987690123',
  whatsappLabel: '+593 98 769 0123',
  instagram: 'https://www.instagram.com/nukanchikcoffee/',
  address: 'Calle Sucre, Otavalo · Imbabura · Ecuador',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%C3%91ukanchik+Coffee+Otavalo',
}

// Envío. Tarifas referenciales SOLO para la demo.
// kg = peso del pedido en kilos, sub = subtotal en USD
export const SHIPPING = [
  { id: 'pickup', group: 'local', price: () => 0, eta: { es: 'Listo en 2 horas', en: 'Ready in 2 hours' } },
  { id: 'otavalo', group: 'local', price: () => 1.5, eta: { es: 'Hoy o mañana', en: 'Today or tomorrow' } },
  { id: 'ecuador', group: 'national', price: (kg, sub) => (sub >= 60 ? 0 : 5), eta: { es: '24 a 72 horas', en: '24 to 72 hours' } },
  { id: 'americas', group: 'intl', price: (kg) => 28 + extraKg(kg) * 10, eta: { es: '5 a 10 días hábiles', en: '5 to 10 business days' } },
  { id: 'europe', group: 'intl', price: (kg) => 38 + extraKg(kg) * 12, eta: { es: '7 a 12 días hábiles', en: '7 to 12 business days' } },
  { id: 'world', group: 'intl', price: (kg) => 45 + extraKg(kg) * 14, eta: { es: '8 a 15 días hábiles', en: '8 to 15 business days' } },
]
const extraKg = (kg) => Math.max(0, Math.ceil(kg) - 1)

// Suscripción
export const SUB_DISCOUNT = 0.1
export const SUB_FREQ = [
  { id: 'weekly', perMonth: 4.33 },
  { id: 'biweekly', perMonth: 2.17 },
  { id: 'monthly', perMonth: 1 },
]
export const SUB_DELIVERY = [
  { id: 'pickup', fee: 0 },
  { id: 'otavalo', fee: 0 },
  { id: 'ecuador', fee: 3.5 },
]

// Club de fidelidad
export const CLUB = {
  stampsForFree: 8, // sellos para un café gratis
  pointsPerDollar: 1,
  welcomePoints: 20,
  subBonus: 50,
  levels: [
    { id: 'seed', min: 0, discount: 0 },
    { id: 'cherry', min: 100, discount: 0.05 },
    { id: 'roast', min: 300, discount: 0.1 },
  ],
  rewards: [
    { id: 'cookie', cost: 40 },
    { id: 'americano', cost: 50 },
    { id: 'bag', cost: 150 },
    { id: 'workshop', cost: 300 },
  ],
}

export const levelFor = (lifetime) => {
  const lv = [...CLUB.levels].reverse().find((l) => lifetime >= l.min)
  const idx = CLUB.levels.indexOf(lv)
  const next = CLUB.levels[idx + 1] || null
  return { ...lv, next }
}

export const money = (n) => `$${n.toFixed(2)}`
