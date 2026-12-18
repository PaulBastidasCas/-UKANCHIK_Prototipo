import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { money } from '../data/config'
import { getProducer } from '../data/producers'
import ProductArt from './ProductArt'

export default function ProductCard({ p }) {
  const { t, L, addToCart, soldOut } = useStore()
  const first = p.sizes[0]
  const out = soldOut[p.id]
  const producer = p.producers[0] ? getProducer(p.producers[0]) : null
  const sizeLabel = first.g ? (first.g >= 1000 ? `${first.g / 1000} kg` : `${first.g} g`) : L(first.unit)

  return (
    <article className={`card product-card ${out ? 'is-out' : ''}`}>
      <Link to={`/producto/${p.id}`} className={`product-media ${p.art.type === 'photo' ? 'photo' : ''}`}>
        <ProductArt art={p.art} alt={L(p.name)} />
        {out && <span className="tag tag-out">{t('sold_out')}</span>}
        <span className="tag tag-cat">{t(`cat_${p.cat}`)}</span>
      </Link>
      <div className="product-body">
        <Link to={`/producto/${p.id}`} className="product-name">{L(p.name)}</Link>
        <p className="muted small">{L(p.short)}</p>
        {producer && <p className="producer-line">{producer.name} · {producer.place}</p>}
        <div className="product-foot">
          <span className="price">
            {p.sizes.length > 1 && <small>{t('from')} </small>}
            {money(first.price)} <small>/ {sizeLabel}</small>
          </span>
          <button
            className="btn btn-sm"
            disabled={out}
            onClick={() => addToCart({ id: p.id, g: first.g, grind: p.grind ? 'whole' : null, qty: 1, price: first.price })}
          >
            {t('add')}
          </button>
        </div>
      </div>
    </article>
  )
}
