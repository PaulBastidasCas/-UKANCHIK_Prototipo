import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { IconCheck } from '../components/Icons'
import ProductArt from '../components/ProductArt'
import { useStore } from '../context/StoreContext'
import { SUB_DELIVERY, SUB_DISCOUNT, SUB_FREQ, money } from '../data/config'
import { GRINDS, products } from '../data/products'

const coffees = products.filter((p) => p.cat === 'cafe')

export default function Subscription() {
  const { t, L, createSub, me } = useStore()
  const [params] = useSearchParams()
  const [coffee, setCoffee] = useState(params.get('cafe') || 'roaster')
  const [g, setG] = useState(250)
  const [grind, setGrind] = useState('whole')
  const [freq, setFreq] = useState('biweekly')
  const [delivery, setDelivery] = useState('otavalo')
  const [form, setForm] = useState({ name: me?.name || '', phone: '', address: '' })
  const [done, setDone] = useState(null)

  // Precio base: el café elegido, o el promedio de los cafés para la selección del tostador
  const baseFor = (grams) => {
    if (coffee === 'roaster') {
      const prices = coffees.map((c) => c.sizes.find((s) => s.g === grams).price)
      return Math.round((prices.reduce((a, b) => a + b, 0) / prices.length) * 100) / 100
    }
    return coffees.find((c) => c.id === coffee).sizes.find((s) => s.g === grams).price
  }
  const base = baseFor(g)
  const disc = base * SUB_DISCOUNT
  const fee = SUB_DELIVERY.find((d) => d.id === delivery).fee
  const perDelivery = base - disc + fee
  const perMonth = perDelivery * SUB_FREQ.find((f) => f.id === freq).perMonth

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || (delivery !== 'pickup' && !form.address.trim())) return
    const id = createSub({ customer: form.name, coffee, g, grind, freq, delivery, price: Math.round(perDelivery * 100) / 100 })
    setDone(id)
  }

  if (done)
    return (
      <section className="wrap page center narrow">
        <div className="success-mark"><IconCheck width={34} height={34} /></div>
        <h1>{t('sub_done')}</h1>
        <p className="lead">{done} · {t(`f_${freq}`)} · {money(perDelivery)} / {t('per_delivery').toLowerCase()}</p>
        <div className="row gap center-row">
          <Link to="/cuenta" className="btn">{t('nav_account')}</Link>
          <Link to="/club" className="btn btn-ghost">{t('nav_club')}</Link>
        </div>
      </section>
    )

  return (
    <section className="wrap page">
      <header className="page-head">
        <h1>{t('sub_title')}</h1>
        <p className="lead">{t('sub_text')}</p>
        <ul className="perks">
          {t('sub_perks').map((perk) => <li key={perk}><IconCheck width={16} /> {perk}</li>)}
        </ul>
      </header>

      <form className="sub-layout" onSubmit={submit}>
        <div className="sub-steps">
          <fieldset>
            <legend><span>1</span>{t('sub_step1')}</legend>
            <div className="option-grid">
              <button type="button" className={`option ${coffee === 'roaster' ? 'on' : ''}`} onClick={() => setCoffee('roaster')}>
                <b>{t('sub_roaster')}</b>
                <small>{t('sub_roaster_d')}</small>
              </button>
              {coffees.map((c) => (
                <button type="button" key={c.id} className={`option with-art ${coffee === c.id ? 'on' : ''}`} onClick={() => setCoffee(c.id)}>
                  <span className="option-art"><ProductArt art={c.art} alt="" /></span>
                  <span><b>{L(c.name)}</b><small>{L(c.short)}</small></span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend><span>2</span>{t('sub_step2')}</legend>
            <div className="chips">
              {[250, 500, 1000].map((x) => (
                <button type="button" key={x} className={`chip ${g === x ? 'on' : ''}`} onClick={() => setG(x)}>
                  {x >= 1000 ? '1 kg' : `${x} g`}
                </button>
              ))}
            </div>
            <div className="chips mt">
              {GRINDS.map((x) => (
                <button type="button" key={x} className={`chip ${grind === x ? 'on' : ''}`} onClick={() => setGrind(x)}>{t(`g_${x}`)}</button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend><span>3</span>{t('sub_step3')}</legend>
            <div className="option-grid three">
              {SUB_FREQ.map((f) => (
                <button type="button" key={f.id} className={`option ${freq === f.id ? 'on' : ''}`} onClick={() => setFreq(f.id)}>
                  <b>{t(`f_${f.id}`)}</b>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend><span>4</span>{t('sub_step4')}</legend>
            <div className="option-grid three">
              {SUB_DELIVERY.map((d) => (
                <button type="button" key={d.id} className={`option ${delivery === d.id ? 'on' : ''}`} onClick={() => setDelivery(d.id)}>
                  <b>{t(`d_${d.id}`)}</b>
                  <small>{t(`d_${d.id}_d`)}{d.fee ? ` · ${money(d.fee)}` : ''}</small>
                </button>
              ))}
            </div>
            <div className="form-grid mt">
              <input className="input" placeholder={t('name')} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <input className="input" placeholder={t('phone')} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              {delivery !== 'pickup' && (
                <input className="input full" placeholder={t('address')} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
              )}
            </div>
          </fieldset>
        </div>

        <aside className="summary card">
          <h3>{t('summary')}</h3>
          <p className="summary-title">{coffee === 'roaster' ? t('sub_roaster') : L(coffees.find((c) => c.id === coffee).name)}</p>
          <p className="muted small">{g >= 1000 ? '1 kg' : `${g} g`} · {t(`g_${grind}`)} · {t(`f_${freq}`)}</p>
          <dl className="totals">
            <div><dt>{t('subtotal')}</dt><dd>{money(base)}</dd></div>
            <div className="accent"><dt>{t('discount')} (10 %)</dt><dd>−{money(disc)}</dd></div>
            <div><dt>{t('delivery_fee')}</dt><dd>{fee ? money(fee) : t('free')}</dd></div>
            <div className="grand"><dt>{t('per_delivery')}</dt><dd>{money(perDelivery)}</dd></div>
            <div><dt>{t('approx_month')}</dt><dd>{money(perMonth)}</dd></div>
          </dl>
          <button className="btn block" type="submit">{t('sub_confirm')}</button>
          <p className="muted tiny">{t('pay_note')}</p>
        </aside>
      </form>
    </section>
  )
}
