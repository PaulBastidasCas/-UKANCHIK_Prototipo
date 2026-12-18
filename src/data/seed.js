// Datos iniciales de la demo para que el Panel del negocio no aparezca vacío.
// Todos los clientes son ficticios.

const daysAgo = (n) => new Date(Date.now() - n * 86400000).toISOString()
const daysAhead = (n) => new Date(Date.now() + n * 86400000).toISOString()

export const seedOrders = () => [
  {
    id: 'NK-3107', date: daysAgo(0), customer: 'Emily R.', country: 'Estados Unidos', ship: 'americas', status: 'received', mine: false,
    items: [{ id: 'cafe-palanda-honey', g: 500, grind: 'filter', qty: 2, price: 20.5 }, { id: 'choco-uvilla', g: 50, qty: 3, price: 4.8 }],
    subtotal: 55.4, shipping: 28, discount: 0, total: 83.4,
  },
  {
    id: 'NK-3106', date: daysAgo(1), customer: 'Jonas K.', country: 'Alemania', ship: 'europe', status: 'preparing', mine: false,
    items: [{ id: 'cafe-intag-lavado', g: 1000, grind: 'whole', qty: 1, price: 32 }, { id: 'choco-70', g: 50, qty: 4, price: 4.5 }],
    subtotal: 50, shipping: 38, discount: 0, total: 88,
  },
  {
    id: 'NK-3105', date: daysAgo(2), customer: 'Andrea V.', country: 'Ecuador (Quito)', ship: 'ecuador', status: 'shipped', mine: false,
    items: [{ id: 'cafe-blend-espresso', g: 500, grind: 'espresso', qty: 1, price: 15.5 }, { id: 'quinua', g: 500, qty: 2, price: 4 }],
    subtotal: 23.5, shipping: 5, discount: 0, total: 28.5,
  },
  {
    id: 'NK-3104', date: daysAgo(4), customer: 'Luis T.', country: 'Ecuador (Otavalo)', ship: 'pickup', status: 'delivered', mine: false,
    items: [{ id: 'cafe-intag-lavado', g: 250, grind: 'moka', qty: 2, price: 9.5 }],
    subtotal: 19, shipping: 0, discount: 0.95, total: 18.05,
  },
  {
    id: 'NK-3103', date: daysAgo(6), customer: 'Claire M.', country: 'Canadá', ship: 'americas', status: 'delivered', mine: false,
    items: [{ id: 'aeropress', g: 0, qty: 1, price: 55 }, { id: 'cafe-palanda-honey', g: 250, grind: 'filter', qty: 2, price: 11 }],
    subtotal: 77, shipping: 28, discount: 0, total: 105,
  },
]

export const seedSubs = () => [
  { id: 'SUB-208', customer: 'Rosa A.', coffee: 'cafe-intag-lavado', g: 500, grind: 'moka', freq: 'weekly', delivery: 'otavalo', status: 'active', next: daysAhead(2), mine: false, price: 15.75 },
  { id: 'SUB-207', customer: 'Diego P.', coffee: 'roaster', g: 250, grind: 'filter', freq: 'biweekly', delivery: 'pickup', status: 'active', next: daysAhead(5), mine: false, price: 9.9 },
  { id: 'SUB-206', customer: 'Hotel Andino', coffee: 'cafe-blend-espresso', g: 1000, grind: 'espresso', freq: 'weekly', delivery: 'otavalo', status: 'active', next: daysAhead(1), mine: false, price: 25.2 },
  { id: 'SUB-205', customer: 'Carla S.', coffee: 'cafe-palanda-honey', g: 250, grind: 'whole', freq: 'monthly', delivery: 'ecuador', status: 'paused', next: daysAhead(20), mine: false, price: 13.4 },
]

export const seedMembers = () => [
  { code: 'NK-1024', name: 'María C.', points: 180, lifetime: 230, stamps: 5, vouchers: [], mine: false, history: [] },
  { code: 'NK-1031', name: 'Kevin Q.', points: 64, lifetime: 64, stamps: 7, vouchers: [], mine: false, history: [] },
  { code: 'NK-1045', name: 'Sisa M.', points: 312, lifetime: 412, stamps: 2, vouchers: ['free'], mine: false, history: [] },
  { code: 'NK-1052', name: 'Pedro L.', points: 25, lifetime: 25, stamps: 1, vouchers: [], mine: false, history: [] },
]
