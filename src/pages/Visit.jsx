import { IconChat, IconPin } from '../components/Icons'
import { useStore } from '../context/StoreContext'
import { BUSINESS, money } from '../data/config'

// Menú tomado de la pizarra de la cafetería; precios de ejemplo.
const MENU = [
  {
    title: { es: 'Café', en: 'Coffee' },
    items: [
      ['Espresso', 1.75], ['Americano', 2], ['Macchiato', 2.25], ['Cappuccino', 2.75],
      ['Latte', 3], ['Moca', 3.25], [{ es: 'Filtrado V60 / AeroPress', en: 'V60 / AeroPress pour-over' }, 3.5],
    ],
  },
  {
    title: { es: 'Fríos', en: 'Cold drinks' },
    items: [['Iced latte', 3.25], ['Affogato', 3.5], [{ es: 'Frappuccino de oreo', en: 'Oreo frappuccino' }, 4]],
  },
  {
    title: { es: 'Chocolate e infusiones', en: 'Chocolate & infusions' },
    items: [
      [{ es: 'Chocolate caliente', en: 'Hot chocolate' }, 2.75], ['Guayusa', 1.5],
      [{ es: 'Frutos rojos', en: 'Red berries' }, 1.75], [{ es: 'Flor de Jamaica', en: 'Hibiscus' }, 1.75],
    ],
  },
  {
    title: { es: 'Para acompañar', en: 'To go with it' },
    items: [
      ['Cookie', 1.5], [{ es: 'Torta de chocolate', en: 'Chocolate cake' }, 3],
      [{ es: 'Desayuno con waffles', en: 'Waffle breakfast' }, 5], [{ es: 'Tostada integral vegetariana', en: 'Vegetarian wholegrain toast' }, 4.5],
      [{ es: 'Desayuno sorpresa (pedido previo)', en: 'Surprise breakfast box (pre-order)' }, 15],
    ],
  },
]

export default function Visit() {
  const { t, L } = useStore()
  return (
    <section className="wrap page">
      <header className="page-head">
        <h1>{t('visit_title')}</h1>
        <p className="lead">{t('visit_text')}</p>
      </header>

      <div className="visit-grid">
        <div className="card block-pad visit-info">
          <p className="row gap-sm"><IconPin /> {BUSINESS.address}</p>
          <p className="muted small">{t('hours')}: {t('hours_v')}</p>
          <div className="row gap wrap-row">
            <a className="btn" href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer">{t('how_to_get')}</a>
            <a className="btn btn-ghost" href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noreferrer">
              <IconChat width={16} /> {t('write_whatsapp')}
            </a>
          </div>
        </div>
        <div className="visit-logo">
          <img src="/img/logo.jpg" alt="Ñukanchik Coffee" />
        </div>
      </div>

      <div className="section">
        <h2>{t('menu_title')}</h2>
        <div className="menu-board">
          {MENU.map((sec) => (
            <div key={L(sec.title)} className="menu-col">
              <h3>{L(sec.title)}</h3>
              <ul>
                {sec.items.map(([name, price]) => (
                  <li key={L(name)}>
                    <span>{L(name)}</span>
                    <i />
                    <b>{money(price)}</b>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="muted tiny">{t('menu_note')}</p>
      </div>
    </section>
  )
}
