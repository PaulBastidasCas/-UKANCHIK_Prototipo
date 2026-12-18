import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { money } from '../data/config'
import { getProduct } from '../data/products'
import { StatusTrack } from './OrderDone'

const fmt = (iso, lang) => new Date(iso).toLocaleDateString(lang === 'en' ? 'en-US' : 'es-EC', { day: 'numeric', month: 'long' })

export default function Account() {
  const { t, L, lang, orders, subs, me, setSubStatus, skipSub } = useStore()
  const myOrders = orders.filter((o) => o.mine)
  const mySubs = subs.filter((s) => s.mine && s.status !== 'cancelled')

  return (
    <section className="wrap page">
      <header className="page-head row between wrap-row">
        <h1>{t('acc_title')}</h1>
        {me ? (
          <Link to="/club" className="member-chip">{me.name} · {me.code} · {me.points} pts</Link>
        ) : (
          <Link to="/club" className="btn btn-ghost btn-sm">{t('club_join')}</Link>
        )}
      </header>

      <div className="section">
        <h2>{t('acc_subs')}</h2>
        {mySubs.length ? (
          <div className="sub-cards">
            {mySubs.map((s) => (
              <div key={s.id} className="card block-pad sub-card">
                <div className="row between">
                  <b>{s.coffee === 'roaster' ? t('sub_roaster') : L(getProduct(s.coffee).name)}</b>
                  <span className={`status-pill ${s.status}`}>{t(s.status)}</span>
                </div>
                <p className="muted small">
                  {s.g >= 1000 ? '1 kg' : `${s.g} g`} · {t(`g_${s.grind}`)} · {t(`f_${s.freq}`)} · {t(`d_${s.delivery}`)} · {money(s.price)}
                </p>
                {s.status === 'active' && <p className="small">{t('next_delivery')}: <b>{fmt(s.next, lang)}</b></p>}
                <div className="row gap-sm wrap-row">
                  {s.status === 'active' ? (
                    <button className="btn btn-ghost btn-sm" onClick={() => setSubStatus(s.id, 'paused')}>{t('pause')}</button>
                  ) : (
                    <button className="btn btn-ghost btn-sm" onClick={() => setSubStatus(s.id, 'active')}>{t('resume')}</button>
                  )}
                  {s.status === 'active' && <button className="btn btn-ghost btn-sm" onClick={() => skipSub(s.id)}>{t('skip')}</button>}
                  <button className="link-btn danger" onClick={() => setSubStatus(s.id, 'cancelled')}>{t('cancel')}</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty">{t('acc_none_subs')} <Link to="/suscripcion">{t('sub_title')} →</Link></p>
        )}
      </div>

      <div className="section">
        <h2>{t('acc_orders')}</h2>
        {myOrders.length ? (
          myOrders.map((o) => (
            <div key={o.id} className="card block-pad order-card">
              <div className="row between wrap-row">
                <b>{o.id}</b>
                <span className="muted small">{fmt(o.date, lang)} · {t(`s_${o.ship}`)} · {money(o.total)}</span>
              </div>
              <StatusTrack status={o.status} />
            </div>
          ))
        ) : (
          <p className="empty">{t('acc_none_orders')} <Link to="/tienda">{t('nav_shop')} →</Link></p>
        )}
      </div>
    </section>
  )
}
