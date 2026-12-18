import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { BUSINESS } from '../data/config'
import { IconCart, IconChat, IconClose, IconMenu, IconUser } from './Icons'

function LangToggle() {
  const { lang, setLang } = useStore()
  return (
    <div className="lang" role="group" aria-label="Idioma / Language">
      <button className={lang === 'es' ? 'on' : ''} onClick={() => setLang('es')}>ES</button>
      <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
    </div>
  )
}

function Header() {
  const { t, cartCount } = useStore()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const links = [
    ['/tienda', t('nav_shop')],
    ['/productores', t('nav_producers')],
    ['/suscripcion', t('nav_sub')],
    ['/club', t('nav_club')],
    ['/visitanos', t('nav_visit')],
  ]
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link to="/" className="brand" aria-label="Ñukanchik Coffee">
          <img src="/favicon.png" alt="" />
          <span>
            <b>ÑUKANCHIK</b>
            <small>COFFEE</small>
          </span>
        </Link>
        <nav className={`nav ${open ? 'open' : ''}`}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to}>{label}</NavLink>
          ))}
          <NavLink to="/cuenta" className="nav-account">{t('nav_account')}</NavLink>
        </nav>
        <div className="header-actions">
          <LangToggle />
          <Link to="/cuenta" className="icon-btn hide-sm" aria-label={t('nav_account')}><IconUser /></Link>
          <Link to="/carrito" className="icon-btn cart-btn" aria-label={t('nav_cart')}>
            <IconCart />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
          <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Menú">
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  const { t } = useStore()
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <img src="/img/logo.jpg" alt="Ñukanchik Coffee" className="footer-logo" />
          <p className="muted">{t('footer_text')}</p>
        </div>
        <div>
          <h4>{t('nav_shop')}</h4>
          <Link to="/tienda?cat=cafe">{t('cat_cafe')}</Link>
          <Link to="/tienda?cat=chocolate">{t('cat_chocolate')}</Link>
          <Link to="/tienda?cat=granos">{t('cat_granos')}</Link>
          <Link to="/tienda?cat=metodos">{t('cat_metodos')}</Link>
        </div>
        <div>
          <h4>Ñukanchik</h4>
          <Link to="/productores">{t('nav_producers')}</Link>
          <Link to="/suscripcion">{t('nav_sub')}</Link>
          <Link to="/club">{t('nav_club')}</Link>
          <Link to="/visitanos">{t('nav_visit')}</Link>
        </div>
        <div>
          <h4>{t('nav_visit')}</h4>
          <p className="muted small">{BUSINESS.address}</p>
          <a href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp {BUSINESS.whatsappLabel}</a>
          <a href={BUSINESS.instagram} target="_blank" rel="noreferrer">Instagram @nukanchikcoffee</a>
          <Link to="/panel" className="panel-link">{t('nav_panel')} →</Link>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Ñukanchik Coffee · Otavalo</span>
        <span>{t('footer_proto')}</span>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { t, toast } = useStore()
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      <div className="demo-banner">{t('demo_banner')}</div>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <a className="wa-float" href={`https://wa.me/${BUSINESS.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <IconChat width={24} height={24} />
      </a>
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
