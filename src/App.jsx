import { Link, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { useStore } from './context/StoreContext'
import Account from './pages/Account'
import Cart from './pages/Cart'
import Club from './pages/Club'
import Home from './pages/Home'
import OrderDone from './pages/OrderDone'
import Panel from './pages/Panel'
import ProducerDetail from './pages/ProducerDetail'
import Producers from './pages/Producers'
import ProductDetail from './pages/ProductDetail'
import Shop from './pages/Shop'
import Subscription from './pages/Subscription'
import Visit from './pages/Visit'

function NotFound() {
  const { t } = useStore()
  return (
    <section className="wrap page center">
      <h1>{t('not_found')}</h1>
      <Link to="/" className="btn">{t('go_home')}</Link>
    </section>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tienda" element={<Shop />} />
        <Route path="producto/:id" element={<ProductDetail />} />
        <Route path="productores" element={<Producers />} />
        <Route path="productores/:id" element={<ProducerDetail />} />
        <Route path="suscripcion" element={<Subscription />} />
        <Route path="club" element={<Club />} />
        <Route path="carrito" element={<Cart />} />
        <Route path="pedido/:id" element={<OrderDone />} />
        <Route path="cuenta" element={<Account />} />
        <Route path="visitanos" element={<Visit />} />
        <Route path="panel" element={<Panel />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
