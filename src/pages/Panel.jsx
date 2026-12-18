import { useState } from 'react'
import { useStore } from '../context/StoreContext'
import { levelFor, money } from '../data/config'
import { getProduct, products } from '../data/products'
import { STATUSES } from './OrderDone'

const TABS = ['orders', 'subs', 'club', 'stock']

export default function Panel() {
  const { t, L, lang, orders, subs, members, soldOut, setOrderStatus, setSubStatus, registerVisit, toggleStock, resetDemo, notify } = useStore()
  const [tab, setTab] = useState('orders')
  const [code, setCode] = useState('')
  const [amount, setAmount] = useState('3.50')

  const fmt = (iso) => new Date(iso).toLocaleDateString(lang === 'en' ? 'en-US' : 'es-EC', { day: '2-digit', month: 'short' })
  const live = orders.filter((o) => o.status !== 'cancelled')
  const sales = live.reduce((s, o) => s + o.total, 0)
  const intl = live.filter((o) => ['americas', 'europe', 'world'].includes(o.ship)).length
  const activeSubs = subs.filter((s) => s.status === 'active').length

  const kpis = [
    [t('kpi_sales'), money(sales)],
    [t('kpi_orders'), live.length],
    [t('kpi_intl'), intl],
    [t('kpi_subs'), activeSubs],
    [t('kpi_members'), members.length],
  ]

  const register = (e) => {
    e.preventDefault()
    const m = registerVisit(code, parseFloat(amount) || 0)
    notify(m ? t('p_reg_ok', { name: m.name }) : t('p_not_found'))
    if (m) setCode('')
  }

  return (
    <section className="wrap page">
      <header className="page-head row between wrap-row">
        <div>
          <h1>{t('panel_title')}</h1>
          <p className="muted">{t('panel_text')}</p>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={resetDemo}>{t('p_reset')}</button>
      </header>

      <div className="kpis">
        {kpis.map(([label, value]) => (
          <div key={label} className="card kpi">
            <small>{label}</small>
            <b>{value}</b>
          </div>
        ))}
      </div>

      <div className="chips tabs">
        {TABS.map((x) => (
          <button key={x} className={`chip ${tab === x ? 'on' : ''}`} onClick={() => setTab(x)}>{t(`p_${x}`)}</button>
        ))}
      </div>

      {tab === 'orders' && (
        <div className="table-wrap card">
          <table>
            <thead>
              <tr><th>{t('order_number')}</th><th>{t('p_date')}</th><th>{t('p_customer')}</th><th>{t('p_dest')}</th><th>{t('total')}</th><th>{t('p_status')}</th></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <b>{o.id}</b>
                    <small className="muted block">{o.items.map((i) => `${i.qty}× ${L(getProduct(i.id).name)}`).join(', ')}</small>
                  </td>
                  <td>{fmt(o.date)}</td>
                  <td>{o.customer}</td>
                  <td>{o.country}<small className="muted block">{t(`s_${o.ship}`)}</small></td>
                  <td>{money(o.total)}</td>
                  <td>
                    <select className="input input-sm" value={o.status} onChange={(e) => setOrderStatus(o.id, e.target.value)}>
                      {[...STATUSES, 'cancelled'].map((s) => <option key={s} value={s}>{t(`st_${s}`)}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'subs' && (
        <div className="table-wrap card">
          <table>
            <thead>
              <tr><th>ID</th><th>{t('p_customer')}</th><th>{t('p_plan')}</th><th>{t('delivery_fee')}</th><th>{t('next_delivery')}</th><th>{t('p_status')}</th></tr>
            </thead>
            <tbody>
              {subs.map((s) => (
                <tr key={s.id}>
                  <td><b>{s.id}</b></td>
                  <td>{s.customer}</td>
                  <td>
                    {s.coffee === 'roaster' ? t('sub_roaster') : L(getProduct(s.coffee).name)}
                    <small className="muted block">{s.g >= 1000 ? '1 kg' : `${s.g} g`} · {t(`g_${s.grind}`)} · {t(`f_${s.freq}`)} · {money(s.price)}</small>
                  </td>
                  <td>{t(`d_${s.delivery}`)}</td>
                  <td>{s.status === 'active' ? fmt(s.next) : '—'}</td>
                  <td>
                    <select className="input input-sm" value={s.status} onChange={(e) => setSubStatus(s.id, e.target.value)}>
                      {['active', 'paused', 'cancelled'].map((x) => <option key={x} value={x}>{t(x)}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'club' && (
        <div className="panel-club">
          <form className="card block-pad" onSubmit={register}>
            <h3>{t('p_club')}</h3>
            <label className="field">
              <span>{t('p_code')}</span>
              <input className="input" value={code} onChange={(e) => setCode(e.target.value)} placeholder="NK-1024" required />
            </label>
            <label className="field">
              <span>{t('p_amount')}</span>
              <input className="input" type="number" step="0.25" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </label>
            <button className="btn block" type="submit">{t('p_register')}</button>
          </form>
          <div className="table-wrap card">
            <table>
              <thead>
                <tr><th>{t('member_code')}</th><th>{t('name')}</th><th>{t('level')}</th><th>{t('stamps')}</th><th>{t('points')}</th></tr>
              </thead>
              <tbody>
                {members.map((m) => (
                  <tr key={m.code} className="clickable" onClick={() => setCode(m.code)}>
                    <td><b>{m.code}</b></td>
                    <td>{m.name}</td>
                    <td>{t(`lv_${levelFor(m.lifetime).id}`)}</td>
                    <td>{m.stamps}/8{m.vouchers.includes('free') ? ' · ☕' : ''}</td>
                    <td>{m.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'stock' && (
        <div className="table-wrap card">
          <table>
            <thead>
              <tr><th>{t('nav_shop')}</th><th>{t('p_category')}</th><th>{t('p_available')}</th></tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>{L(p.name)}</td>
                  <td>{t(`cat_${p.cat}`)}</td>
                  <td>
                    <label className="switch">
                      <input type="checkbox" checked={!soldOut[p.id]} onChange={() => toggleStock(p.id)} />
                      <span />
                    </label>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
