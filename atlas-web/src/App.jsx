import { useState, createContext, useContext } from 'react'
import { Routes, Route } from 'react-router-dom'
import ShopPage from './pages/ShopPage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import SuccessPage from './pages/SuccessPage.jsx'
import TrackingPage from './pages/TrackingPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import AdminLogin from './admin/AdminLogin.jsx'
import AdminLayout from './admin/AdminLayout.jsx'
import AdminDashboard from './admin/AdminDashboard.jsx'
import AdminOrders from './admin/AdminOrders.jsx'
import AdminProducts from './admin/AdminProducts.jsx'
import AdminShortcut from './components/AdminShortcut.jsx'

const LangContext = createContext({ lang: 'fr', setLang: () => {} })
export const useLang = () => useContext(LangContext)

export default function App() {
  const [lang, setLang] = useState('fr')
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="atlas-root" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <AdminShortcut />
        <Routes>
          <Route path="/" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/success/:id" element={<SuccessPage />} />
          <Route path="/track/:id" element={<TrackingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="products" element={<AdminProducts />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </LangContext.Provider>
  )
}