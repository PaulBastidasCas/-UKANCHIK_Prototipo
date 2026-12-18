import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import { CATEGORIES, products } from '../data/products'

export default function Shop() {
  const { t, L } = useStore()
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') || 'all'
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('featured')

  const list = useMemo(() => {
    let r = products.filter((p) => cat === 'all' || p.cat === cat)
    if (q.trim()) {
      const s = q.toLowerCase()
      r = r.filter((p) => `${L(p.name)} ${L(p.short)} ${p.specs.origin || ''}`.toLowerCase().includes(s))
    }
    if (sort === 'low') r = [...r].sort((a, b) => a.sizes[0].price - b.sizes[0].price)
    if (sort === 'high') r = [...r].sort((a, b) => b.sizes[0].price - a.sizes[0].price)
    if (sort === 'featured') r = [...r].sort((a, b) => Number(b.featured) - Number(a.featured))
    return r
  }, [cat, q, sort, L])

  const setCat = (c) => setParams(c === 'all' ? {} : { cat: c })

  return (
    <section className="wrap page">
      <header className="page-head">
        <h1>{t('shop_title')}</h1>
        <p className="lead">{t('shop_text')}</p>
      </header>

      <div className="toolbar">
        <div className="chips" role="tablist">
          {['all', ...CATEGORIES].map((c) => (
            <button key={c} className={`chip ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>
              {t(`cat_${c}`)}
            </button>
          ))}
        </div>
        <div className="row gap-sm">
          <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search')} aria-label={t('search')} />
          <select className="input" value={sort} onChange={(e) => setSort(e.target.value)} aria-label={t('sort')}>
            <option value="featured">{t('sort_featured')}</option>
            <option value="low">{t('sort_low')}</option>
            <option value="high">{t('sort_high')}</option>
          </select>
        </div>
      </div>

      {list.length ? (
        <div className="grid-products">
          {list.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      ) : (
        <p className="empty">{t('no_results')}</p>
      )}
    </section>
  )
}
