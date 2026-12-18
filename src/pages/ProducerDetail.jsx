import { Link, useParams } from 'react-router-dom'
import { IconBack } from '../components/Icons'
import ProductCard from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import { getProducer } from '../data/producers'
import { products } from '../data/products'

export default function ProducerDetail() {
  const { id } = useParams()
  const { t, L } = useStore()
  const pr = getProducer(id)
  if (!pr) return <section className="wrap page"><p>{t('not_found')}</p></section>
  const theirs = products.filter((p) => p.producers.includes(pr.id))

  return (
    <section className="wrap page">
      <Link to="/productores" className="back"><IconBack width={16} /> {t('all_producers')}</Link>

      <div className="story">
        <aside className="story-side">
          <span className="avatar xl" style={{ '--tone': pr.tone }}>{pr.initials}</span>
          <span className="tag">{t('sample_story')}</span>
          <dl className="specs single">
            <div><dt>{t('crop')}</dt><dd>{L(pr.crop)}</dd></div>
            <div><dt>{t('altitude')}</dt><dd>{pr.altitude}</dd></div>
            <div><dt>{t('hectares')}</dt><dd>{pr.hectares}</dd></div>
            <div><dt>{t('since')}</dt><dd>{pr.since}</dd></div>
          </dl>
        </aside>
        <article className="story-body">
          <p className="kicker">{pr.place}</p>
          <h1>{pr.name}</h1>
          <h2 className="story-title">{L(pr.title)}</h2>
          <blockquote>{L(pr.quote)}</blockquote>
          {L(pr.story).map((para, i) => <p key={i}>{para}</p>)}
        </article>
      </div>

      {theirs.length > 0 && (
        <div className="section">
          <h2>{t('their_products')}</h2>
          <div className="grid-products">
            {theirs.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      )}
    </section>
  )
}
