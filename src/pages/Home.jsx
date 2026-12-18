import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { IconArrow, IconBean, IconBox, IconLeaf, IconRepeat, IconStar, IconWheat } from '../components/Icons'
import { useStore } from '../context/StoreContext'
import { producers } from '../data/producers'
import { products } from '../data/products'

export default function Home() {
  const { t, L } = useStore()
  const featured = products.filter((p) => p.featured)

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">{t('hero_kicker')}</p>
            <h1>{t('hero_title')}</h1>
            <p className="lead">{t('hero_text')}</p>
            <div className="row gap">
              <Link to="/tienda" className="btn">{t('hero_cta_shop')}</Link>
              <Link to="/suscripcion" className="btn btn-ghost">{t('hero_cta_sub')}</Link>
            </div>
          </div>
          <div className="hero-logo">
            <img src="/img/logo.jpg" alt="Ñukanchik Coffee" />
          </div>
        </div>
      </section>

      <section className="wrap pillars">
        <div className="pillar"><IconBean /><h3>{t('pillar_coffee')}</h3><p>{t('pillar_coffee_t')}</p></div>
        <div className="pillar"><IconLeaf /><h3>{t('pillar_choco')}</h3><p>{t('pillar_choco_t')}</p></div>
        <div className="pillar"><IconWheat /><h3>{t('pillar_grains')}</h3><p>{t('pillar_grains_t')}</p></div>
      </section>

      <section className="wrap section">
        <div className="tourist">
          <IconBox width={34} height={34} />
          <div>
            <h2>{t('tourist_title')}</h2>
            <p>{t('tourist_text')}</p>
          </div>
          <Link to="/carrito" className="btn btn-ghost">{t('tourist_cta')}</Link>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>{t('featured')}</h2>
          <Link to="/tienda" className="link-arrow">{t('see_all')} <IconArrow width={16} /></Link>
        </div>
        <div className="grid-products">
          {featured.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="band">
        <div className="wrap band-grid">
          <div>
            <p className="kicker">{t('nav_producers')}</p>
            <h2>{t('producers_title')}</h2>
            <p className="lead">{t('producers_text')}</p>
            <Link to="/productores" className="btn">{t('producers_cta')}</Link>
          </div>
          <div className="producer-mini-list">
            {producers.map((pr) => (
              <Link key={pr.id} to={`/productores/${pr.id}`} className="producer-mini">
                <span className="avatar" style={{ '--tone': pr.tone }}>{pr.initials}</span>
                <span>
                  <b>{pr.name}</b>
                  <small>{pr.place} · {L(pr.crop)}</small>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>{t('local_title')}</h2>
        <div className="split">
          <Link to="/suscripcion" className="feature-card">
            <IconRepeat width={28} height={28} />
            <h3>{t('sub_card_t')}</h3>
            <p>{t('sub_card_d')}</p>
            <span className="link-arrow">{t('know_more')} <IconArrow width={16} /></span>
          </Link>
          <Link to="/club" className="feature-card">
            <IconStar width={28} height={28} />
            <h3>{t('club_card_t')}</h3>
            <p>{t('club_card_d')}</p>
            <div className="stamps-preview" aria-hidden>
              {Array.from({ length: 8 }).map((_, i) => <span key={i} className={i < 5 ? 'on' : ''} />)}
            </div>
            <span className="link-arrow">{t('know_more')} <IconArrow width={16} /></span>
          </Link>
        </div>
      </section>
    </>
  )
}
