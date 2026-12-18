import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { producers } from '../data/producers'

export default function Producers() {
  const { t, L } = useStore()
  return (
    <section className="wrap page">
      <header className="page-head">
        <p className="kicker">{t('sample_story')}</p>
        <h1>{t('prod_title')}</h1>
        <p className="lead">{t('prod_text')}</p>
      </header>
      <div className="producers-grid">
        {producers.map((pr) => (
          <Link key={pr.id} to={`/productores/${pr.id}`} className="card producer-tile">
            <div className="producer-tile-top" style={{ '--tone': pr.tone }}>
              <span className="avatar lg" style={{ '--tone': pr.tone }}>{pr.initials}</span>
              <span className="tag">{L(pr.crop)}</span>
            </div>
            <div className="product-body">
              <h3>{pr.name}</h3>
              <p className="muted small">{pr.place} · {pr.altitude}</p>
              <p className="quote">{L(pr.title)}</p>
              <span className="link-arrow">{t('read_story')} →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
