import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { IconBack, IconGlobe } from '../components/Icons'
import ProductArt from '../components/ProductArt'
import { useStore } from '../context/StoreContext'
import { money } from '../data/config'
import { getProducer } from '../data/producers'
import { GRINDS, getProduct } from '../data/products'

const sizeLabel = (s, L) => (s.g ? (s.g >= 1000 ? `${s.g / 1000} kg` : `${s.g} g`) : L(s.unit))

export default function ProductDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const { t, L, addToCart, soldOut } = useStore()
  const p = getProduct(id)
  const [sizeIdx, setSizeIdx] = useState(0)
  const [grind, setGrind] = useState('whole')
  const [qty, setQty] = useState(1)

  if (!p) return <section className="wrap page"><p>{t('not_found')}</p></section>
  const size = p.sizes[sizeIdx]
  const out = soldOut[p.id]
  const specKeys = ['origin', 'altitude', 'variety', 'process', 'roast', 'score', 'cocoa'].filter((k) => p.specs[k])

  return (
    <section className="wrap page">
      <Link to="/tienda" className="back"><IconBack width={16} /> {t('back_shop')}</Link>

      <div className="detail">
        <div className={`detail-media ${p.art.type === 'photo' ? 'photo' : ''}`}>
          <ProductArt art={p.art} alt={L(p.name)} />
        </div>

        <div className="detail-info">
          <p className="kicker">{t(`cat_${p.cat}`)}</p>
          <h1>{L(p.name)}</h1>
          <p className="lead">{L(p.desc)}</p>
          <p className="price big">{money(size.price * qty)}</p>

          {p.sizes.length > 1 && (
            <div className="field">
              <label>{t('size')}</label>
              <div className="chips">
                {p.sizes.map((s, i) => (
                  <button key={s.g} className={`chip ${i === sizeIdx ? 'on' : ''}`} onClick={() => setSizeIdx(i)}>
                    {sizeLabel(s, L)} · {money(s.price)}
                  </button>
                ))}
              </div>
            </div>
          )}

          {p.grind && (
            <div className="field">
              <label>{t('grind')}</label>
              <div className="chips">
                {GRINDS.map((g) => (
                  <button key={g} className={`chip ${grind === g ? 'on' : ''}`} onClick={() => setGrind(g)}>{t(`g_${g}`)}</button>
                ))}
              </div>
            </div>
          )}

          <div className="field">
            <label>{t('qty')}</label>
            <div className="stepper">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="−">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="+">+</button>
            </div>
          </div>

          <div className="row gap wrap-row">
            <button
              className="btn"
              disabled={out}
              onClick={() => addToCart({ id: p.id, g: size.g, grind: p.grind ? grind : null, qty, price: size.price })}
            >
              {out ? t('sold_out') : t('add_cart')}
            </button>
            {p.cat === 'cafe' && (
              <button className="btn btn-ghost" onClick={() => nav(`/suscripcion?cafe=${p.id}`)}>{t('sub_this')}</button>
            )}
          </div>
          <p className="muted small row gap-sm"><IconGlobe width={16} /> {t('ships_world')}</p>

          {specKeys.length > 0 && (
            <dl className="specs">
              {specKeys.map((k) => (
                <div key={k}>
                  <dt>{t(`spec_${k}`)}</dt>
                  <dd>{L(p.specs[k])}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {p.producers.length > 0 && (
        <>
          <div className="trace">
            <h2>{t('trace_title')}</h2>
            <ol>
              {[1, 2, 3, 4].map((n) => (
                <li key={n}><span>{n}</span>{t(`trace_${n}`)}</li>
              ))}
            </ol>
          </div>

          <div className="section">
            <h2>{t('grown_by')}</h2>
            <div className="split">
              {p.producers.map((pid) => {
                const pr = getProducer(pid)
                return (
                  <Link to={`/productores/${pr.id}`} key={pid} className="feature-card producer-card">
                    <span className="avatar lg" style={{ '--tone': pr.tone }}>{pr.initials}</span>
                    <div>
                      <h3>{pr.name}</h3>
                      <p className="muted small">{pr.place} · {pr.altitude}</p>
                      <p className="quote">{L(pr.quote)}</p>
                      <span className="link-arrow">{t('read_story')} →</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </>
      )}
    </section>
  )
}
