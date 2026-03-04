import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import CartDrawer from './components/shop/CartDrawer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Appointments from './pages/Appointments'
import Membership from './pages/Membership'
import ContentLibrary from './pages/ContentLibrary'
import Dashboard from './pages/Dashboard'

// ─── JivoChat Integration ─────────────────────────────────────────────────────
function JivoChat() {
  useEffect(() => {
    // Replace YOUR_JIVOCHAT_ID with your actual JivoChat widget ID
    // e.g. 'abc123def456'
    const JIVOCHAT_ID = import.meta.env.VITE_JIVOCHAT_ID
    if (!JIVOCHAT_ID) return

    const existing = document.getElementById('jivo-script')
    if (existing) return

    const script = document.createElement('script')
    script.id = 'jivo-script'
    script.src = `//code.jivosite.com/widget/${JIVOCHAT_ID}`
    script.async = true
    document.body.appendChild(script)

    return () => {
      const el = document.getElementById('jivo-script')
      el?.parentNode?.removeChild(el)
    }
  }, [])

  return null
}

// ─── Paystack Script ──────────────────────────────────────────────────────────
function PaystackScript() {
  useEffect(() => {
    const existing = document.getElementById('paystack-script')
    if (existing) return

    const script = document.createElement('script')
    script.id = 'paystack-script'
    script.src = 'https://js.paystack.co/v1/inline.js'
    script.async = true
    document.body.appendChild(script)
  }, [])

  return null
}

// ─── Scroll to top on navigation ─────────────────────────────────────────────
function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

// ─── Layout wrapper (shows header/footer conditionally) ──────────────────────
function Layout() {
  const { pathname } = useLocation()
  const isFullscreen = pathname === '/dashboard' && false // adjust if needed

  return (
    <div className="flex flex-col min-h-screen">
      {!isFullscreen && <Header />}
      <main className="flex-1">
        <Routes>
          <Route path="/"                element={<Home />} />
          <Route path="/shop"            element={<Shop />} />
          <Route path="/shop/:category"  element={<Shop />} />
          <Route path="/appointments"    element={<Appointments />} />
          <Route path="/membership"      element={<Membership />} />
          <Route path="/content"         element={<ContentLibrary />} />
          <Route path="/dashboard"       element={<Dashboard />} />
          {/* Catch-all → home */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      {!isFullscreen && <Footer />}
      <CartDrawer />
    </div>
  )
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <JivoChat />
          <PaystackScript />
          <ScrollTop />
          <Layout />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
