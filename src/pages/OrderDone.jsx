import { Link, useParams } from 'react-router-dom'
import { IconCheck } from '../components/Icons'
import { useStore } from '../context/StoreContext'
import { money } from '../data/config'
import { getProduct } from '../data/products'

export const STATUSES = ['received', 'preparing', 'shipped', 'delivered']

export function StatusTrack({ status }) {
  const { t } = useStore()
  const idx = STATUSES.indexOf(status)
  return (
    <ol className="track">
      {STATUSES.map((s, i) => (
        <li key={s} className={i <= idx ? 'done' : ''}>
          <span>{i <= idx ? <IconCheck width={14} /> : i + 1}</span>
          {t(`st_${s}`)}
        </li>
      ))}
    </ol>
  )
}

export default function OrderDone() {
  const { id } = useParams()
  const { t, L, orders } = useStore()
  const o = orders.find((x) => x.id === id)
  if (!o) return <section className="wrap page"><p>{t('not_found')}</p></section>

  return (
    <section className="wrap page narrow">
      <div className="center">
        <div className="success-mark"><IconCheck width={34} height={34} /></div>
        <h1>{t('order_thanks')}</h1>
        <p className="lead">{t('order_number')} <b>{o.id}</b> · {t(`s_${o.ship}`)}</p>
        {o.earned > 0 && <p className="accent-text">{t('order_points', { n: o.earned })}</p>}
        <p className="muted">{t('order_whatsapp')}</p>
      </div>

      <StatusTrack status={o.status} />

      <div className="card block-pad">
        <ul className="order-lines">
          {o.items.map((it, i) => {
            const p = getProduct(it.id)
            return (
              <li key={i}>
                <span>{it.qty} × {L(p.name)} {it.g ? `· ${it.g >= 1000 ? it.g / 1000 + ' kg' : it.g + ' g'}` : ''}</span>
                <span>{money(it.price * it.qty)}</span>
              </li>
            )
          })}
        </ul>
        <dl className="totals">
          <div><dt>{t('subtotal')}</dt><dd>{money(o.subtotal)}</dd></div>
          {o.discount > 0 && <div className="accent"><dt>{t('member_disc')}</dt><dd>−{money(o.discount)}</dd></div>}
          <div><dt>{t('shipping')}</dt><dd>{o.shipping ? money(o.shipping) : t('free')}</dd></div>
          <div className="grand"><dt>{t('total')}</dt><dd>{money(o.total)}</dd></div>
        </dl>
      </div>

      <div className="row gap center-row">
        <Link to="/cuenta" className="btn">{t('view_account')}</Link>
        <Link to="/tienda" className="btn btn-ghost">{t('keep_shopping')}</Link>
      </div>
    </section>
  )
}
