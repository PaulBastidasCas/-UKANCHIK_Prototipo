import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { dict, tx } from '../data/i18n'
import { CLUB, SUB_FREQ } from '../data/config'
import { seedMembers, seedOrders, seedSubs } from '../data/seed'

const StoreContext = createContext(null)
const KEY = 'nukanchik-demo-v1'

const initialState = () => ({
  lang: 'es',
  cart: [],
  orders: seedOrders(),
  subs: seedSubs(),
  members: seedMembers(),
  myCode: null,
  soldOut: { 'moka-vaca': true },
})

const load = () => {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...initialState(), ...JSON.parse(raw) }
  } catch (e) {
    /* almacenamiento no disponible */
  }
  return initialState()
}

const nowIso = () => new Date().toISOString()
const freqDays = { weekly: 7, biweekly: 14, monthly: 30 }
const randomId = (prefix) => `${prefix}-${Math.floor(1000 + Math.random() * 8999)}`

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)
  const [toast, setToast] = useState(null)
  const timer = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch (e) {
      /* almacenamiento no disponible */
    }
    document.documentElement.lang = state.lang
  }, [state])

  const lang = state.lang
  const t = useCallback(
    (key, vars) => {
      let s = dict[lang][key] ?? dict.es[key] ?? key
      if (vars && typeof s === 'string') Object.entries(vars).forEach(([k, v]) => (s = s.replace(`{${k}}`, v)))
      return s
    },
    [lang],
  )
  const L = useCallback((v) => tx(v, lang), [lang])

  const notify = useCallback((msg) => {
    setToast(msg)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const update = (fn) => setState((s) => ({ ...s, ...fn(s) }))

  const me = state.members.find((m) => m.code === state.myCode) || null

  // ---------- helpers del club ----------
  const addPoints = (members, code, pts, label) =>
    members.map((m) =>
      m.code === code
        ? {
            ...m,
            points: m.points + pts,
            lifetime: m.lifetime + Math.max(0, pts),
            history: [{ date: nowIso(), label, pts }, ...m.history].slice(0, 30),
          }
        : m,
    )

  const actions = {
    setLang: (l) => update(() => ({ lang: l })),

    addToCart: (item) => {
      update((s) => {
        const key = `${item.id}|${item.g}|${item.grind || ''}`
        const exists = s.cart.find((c) => c.key === key)
        const cart = exists
          ? s.cart.map((c) => (c.key === key ? { ...c, qty: c.qty + item.qty } : c))
          : [...s.cart, { ...item, key }]
        return { cart }
      })
      notify(t('added'))
    },
    setQty: (key, qty) => update((s) => ({ cart: s.cart.map((c) => (c.key === key ? { ...c, qty: Math.max(1, qty) } : c)) })),
    removeFromCart: (key) => update((s) => ({ cart: s.cart.filter((c) => c.key !== key) })),

    placeOrder: (order) => {
      const id = randomId('NK')
      const earned = order.useClub && state.myCode ? Math.floor(order.subtotal * CLUB.pointsPerDollar) : 0
      update((s) => {
        let members = s.members
        if (earned) members = addPoints(members, s.myCode, earned, { es: `Pedido web ${id}`, en: `Online order ${id}` })
        const newOrder = { ...order, id, date: nowIso(), status: 'received', mine: true, earned }
        return { orders: [newOrder, ...s.orders], cart: [], members }
      })
      return id
    },

    createSub: (sub) => {
      const id = randomId('SUB')
      update((s) => {
        let members = s.members
        if (s.myCode) members = addPoints(members, s.myCode, CLUB.subBonus, { es: `Suscripción ${id}`, en: `Subscription ${id}` })
        const next = new Date(Date.now() + 2 * 86400000).toISOString()
        return { subs: [{ ...sub, id, status: 'active', next, mine: true }, ...s.subs], members }
      })
      return id
    },
    setSubStatus: (id, status) => update((s) => ({ subs: s.subs.map((x) => (x.id === id ? { ...x, status } : x)) })),
    skipSub: (id) =>
      update((s) => ({
        subs: s.subs.map((x) =>
          x.id === id ? { ...x, next: new Date(new Date(x.next).getTime() + freqDays[x.freq] * 86400000).toISOString() } : x,
        ),
      })),

    joinClub: (name, contact) => {
      const code = randomId('NK')
      update((s) => ({
        myCode: code,
        members: [
          {
            code,
            name,
            contact,
            points: CLUB.welcomePoints,
            lifetime: CLUB.welcomePoints,
            stamps: 0,
            vouchers: [],
            mine: true,
            history: [{ date: nowIso(), label: { es: 'Bienvenida al Club', en: 'Welcome to the Club' }, pts: CLUB.welcomePoints }],
          },
          ...s.members,
        ],
      }))
      return code
    },

    // Registro en tienda (lo hace el barista desde el panel)
    registerVisit: (code, amount) => {
      const member = state.members.find((m) => m.code.toUpperCase() === code.trim().toUpperCase())
      if (!member) return null
      const pts = Math.floor(amount * CLUB.pointsPerDollar)
      update((s) => ({
        members: s.members.map((m) => {
          if (m.code !== member.code) return m
          let stamps = m.stamps + 1
          let vouchers = m.vouchers
          if (stamps >= CLUB.stampsForFree) {
            stamps = 0
            vouchers = [...vouchers, 'free']
          }
          return {
            ...m,
            stamps,
            vouchers,
            points: m.points + pts,
            lifetime: m.lifetime + pts,
            history: [{ date: nowIso(), label: { es: 'Visita en tienda (+1 sello)', en: 'Shop visit (+1 stamp)' }, pts }, ...m.history].slice(0, 30),
          }
        }),
      }))
      return member
    },

    redeem: (reward) => {
      if (!me || me.points < reward.cost) return false
      update((s) => ({
        members: s.members.map((m) =>
          m.code === s.myCode
            ? {
                ...m,
                points: m.points - reward.cost,
                vouchers: [...m.vouchers, reward.id],
                history: [{ date: nowIso(), label: { es: 'Canje de premio', en: 'Reward redeemed' }, pts: -reward.cost }, ...m.history],
              }
            : m,
        ),
      }))
      return true
    },
    spendVoucher: (idx) =>
      update((s) => ({
        members: s.members.map((m) => (m.code === s.myCode ? { ...m, vouchers: m.vouchers.filter((_, i) => i !== idx) } : m)),
      })),

    setOrderStatus: (id, status) => update((s) => ({ orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)) })),
    toggleStock: (id) => update((s) => ({ soldOut: { ...s.soldOut, [id]: !s.soldOut[id] } })),
    resetDemo: () => {
      setState({ ...initialState(), lang: state.lang })
      notify(t('p_reset_ok'))
    },
    notify,
  }

  const cartCount = state.cart.reduce((n, c) => n + c.qty, 0)

  const value = useMemo(
    () => ({ ...state, me, t, L, toast, cartCount, ...actions }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, toast, t, L],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
export { SUB_FREQ }
