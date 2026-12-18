import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ProductArt from '../components/ProductArt'
import { useStore } from '../context/StoreContext'
import { SHIPPING, levelFor, money } from '../data/config'
import { getProduct } from '../data/products'

const GROUPS = [
  ['local', 'ship_local'],
  ['national', 'ship_national'],
  ['intl', 'ship_intl'],
]
const PAY = ['card', 'paypal', 'transfer', 'store']

export default function Cart() {
  const { t, L, cart, setQty, removeFromCart, placeOrder, me } = useStore()
  const nav = useNavigate()
  const [ship, setShip] = useState('ecuador')
  const [pay, setPay] = useState('card')
  const [useClub, setUseClub] = useState(Boolean(me))
  const [form, setForm] = useState({ name: me?.name || '', email: '', phone: '', country: 'Ecuador', city: '', address: '' })
  const [error, setError] = useState('')

  if (!cart.length)
    return (
      <section className="wrap page center narrow">
        <h1>{t('cart_title')}</h1>
        <p className="lead">{t('cart_empty')}</p>
        <Link to="/tienda" className="btn">{t('keep_shopping')}</Link>
      </section>
    )

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0)
  const kg = cart.reduce((s, c) => s + ((c.g || 400) * c.qty) / 1000, 0) // métodos: ~400 g por unidad
  const option = SHIPPING.find((s) => s.id === ship)
  const shipping = option.price(kg, subtotal)
  const level = me && useClub ? levelFor(me.lifetime) : null
  const discount = level ? subtotal * level.discount : 0
  const total = subtotal - discount + shipping
  const isPickup = ship === 'pickup'
  const payOptions = PAY.filter((p) => (p === 'store' ? isPickup : true))
  const f = (k) => ({ value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) })

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || (!isPickup && !form.address.trim())) {
      setError(t('required'))
      return
    }
    const country = option.group === 'intl' ? form.country : option.group === 'national' ? `Ecuador (${form.city || '—'})` : 'Ecuador (Otavalo)'
    const id = placeOrder({
      customer: form.name,
      email: form.email,
      phone: form.phone,
      country,
      address: form.address,
      ship,
      pay: payOptions.includes(pay) ? pay : 'card',
      items: cart.map(({ id, g, grind, qty, price }) => ({ id, g, grind, qty, price })),
      subtotal: round(subtotal),
      discount: round(discount),
      shipping: round(shipping),
      total: round(total),
      useClub: Boolean(me && useClub),
    })
    nav(`/pedido/${id}`)
  }

  return (
    <section className="wrap page">
      <header className="page-head">
        <h1>{t('cart_title')}</h1>
      </header>

      <form className="cart-layout" onSubmit={submit}>
        <div>
          <ul className="cart-list card">
            {cart.map((c) => {
              const p = getProduct(c.id)
              return (
                <li key={c.key}>
                  <span className={`cart-thumb ${p.art.type === 'photo' ? 'photo' : ''}`}><ProductArt art={p.art} alt="" /></span>
                  <div className="cart-info">
                    <Link to={`/producto/${p.id}`}><b>{L(p.name)}</b></Link>
                    <small className="muted">
                      {c.g ? (c.g >= 1000 ? `${c.g / 1000} kg` : `${c.g} g`) : L(p.sizes[0].unit)}
                      {c.grind ? ` · ${t(`g_${c.grind}`)}` : ''}
                    </small>
                    <button type="button" className="link-btn" onClick={() => removeFromCart(c.key)}>{t('remove')}</button>
                  </div>
                  <div className="stepper sm">
                    <button type="button" onClick={() => setQty(c.key, c.qty - 1)} aria-label="−">−</button>
                    <span>{c.qty}</span>
                    <button type="button" onClick={() => setQty(c.key, c.qty + 1)} aria-label="+">+</button>
                  </div>
                  <b className="cart-price">{money(c.price * c.qty)}</b>
                </li>
              )
            })}
          </ul>

          <div className="card block-pad" id="envio">
            <h3>{t('ship_where')}</h3>
            {GROUPS.map(([g, label]) => (
              <div key={g} className="ship-group">
                <p className="ship-group-label">{t(label)}</p>
                {SHIPPING.filter((s) => s.group === g).map((s) => {
                  const price = s.price(kg, subtotal)
                  return (
                    <label key={s.id} className={`radio-row ${ship === s.id ? 'on' : ''}`}>
                      <input type="radio" name="ship" checked={ship === s.id} onChange={() => setShip(s.id)} />
                      <span>
                        <b>{t(`s_${s.id}`)}</b>
                        <small>{L(s.eta)}</small>
                      </span>
                      <b>{price ? money(price) : t('free')}</b>
                    </label>
                  )
                })}
              </div>
            ))}
            <p className="muted tiny">
              {t('weight')}: {kg.toFixed(2)} kg · {option.group === 'intl' ? t('ship_intl_note') : t('ship_free_note')}
            </p>
          </div>

          <div className="card block-pad">
            <h3>{t('checkout')}</h3>
            <div className="form-grid">
              <input className="input" placeholder={t('name')} {...f('name')} />
              <input className="input" type="email" placeholder={t('email')} {...f('email')} />
              <input className="input" placeholder={t('phone')} {...f('phone')} />
              {option.group === 'intl' && <input className="input" placeholder={t('country')} {...f('country')} />}
              {option.group === 'national' && <input className="input" placeholder={t('city')} {...f('city')} />}
              {!isPickup && <input className="input full" placeholder={t('address')} {...f('address')} />}
            </div>

            <h4 className="mt">{t('pay_method')}</h4>
            <div className="chips">
              {payOptions.map((p) => (
                <button type="button" key={p} className={`chip ${pay === p ? 'on' : ''}`} onClick={() => setPay(p)}>{t(`pay_${p}`)}</button>
              ))}
            </div>
            <p className="muted tiny">{t('pay_note')}</p>
          </div>
        </div>

        <aside className="summary card">
          <h3>{t('summary')}</h3>
          <dl className="totals">
            <div><dt>{t('subtotal')}</dt><dd>{money(subtotal)}</dd></div>
            {discount > 0 && <div className="accent"><dt>{t('member_disc')} ({level.discount * 100} %)</dt><dd>−{money(discount)}</dd></div>}
            <div><dt>{t('shipping')} · {t(`s_${ship}`)}</dt><dd>{shipping ? money(shipping) : t('free')}</dd></div>
            <div className="grand"><dt>{t('total')}</dt><dd>{money(total)}</dd></div>
          </dl>
          {me && (
            <label className="check">
              <input type="checkbox" checked={useClub} onChange={(e) => setUseClub(e.target.checked)} />
              <span>{t('join_club_checkout')} ({me.code})</span>
            </label>
          )}
          {error && <p className="error">{error}</p>}
          <button className="btn block" type="submit">{t('place_order')}</button>
          <Link to="/tienda" className="link-btn center-text">{t('keep_shopping')}</Link>
        </aside>
      </form>
    </section>
  )
}

const round = (n) => Math.round(n * 100) / 100
