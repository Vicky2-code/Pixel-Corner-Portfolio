import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home'
import EcommerceDemo from './pages/demos/EcommerceDemo'
import BillingDemo from './pages/demos/BillingDemo'
import RestaurantDemo from './pages/demos/RestaurantDemo'
import SalonDemo from './pages/demos/SalonDemo'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/demo/ecommerce" element={<EcommerceDemo />} />
        <Route path="/demo/billing" element={<BillingDemo />} />
        <Route path="/demo/restaurant" element={<RestaurantDemo />} />
        <Route path="/demo/salon" element={<SalonDemo />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}
