import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShoppingBag, Menu, X, User, Heart, LogOut, ChevronDown } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'

const navLinks = [
  { to: '/', label: 'Home' },
  {
    label: 'Shop',
    children: [
      { to: '/shop/lingerie', label: 'Lingerie' },
      { to: '/shop/perfume', label: 'Perfumes' },
    ],
  },
  { to: '/appointments', label: 'Appointments' },
  { to: '/membership', label: 'Membership' },
  { to: '/content', label: 'Wellness Hub' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [shopOpen, setShopOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { itemCount, toggleCart } = useCart()
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    logout()
    setUserMenuOpen(false)
    navigate('/')
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-card py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="section-container flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex flex-col leading-none group">
          <span className={`font-serif text-lg font-bold tracking-wide transition-colors ${scrolled ? 'text-plum-700' : 'text-white'}`}>
            HerMind
          </span>
          <span className={`text-xs tracking-[0.25em] uppercase transition-colors ${scrolled ? 'text-gold-500' : 'text-gold-300'}`}>
            &amp; BodyBuild
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label} className="relative">
                <button
                  onClick={() => setShopOpen(!shopOpen)}
                  onBlur={() => setTimeout(() => setShopOpen(false), 150)}
                  className={`flex items-center gap-1 text-sm font-medium tracking-wide transition-colors ${
                    scrolled ? 'text-charcoal hover:text-plum-700' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.label}
                  <ChevronDown size={14} className={`transition-transform ${shopOpen ? 'rotate-180' : ''}`} />
                </button>
                {shopOpen && (
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-luxury py-2 min-w-[140px] animate-fade-in">
                    {link.children.map((c) => (
                      <Link
                        key={c.to}
                        to={c.to}
                        onClick={() => setShopOpen(false)}
                        className="block px-5 py-2.5 text-sm text-charcoal hover:bg-blush hover:text-plum-700 transition-colors"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to!}
                className={({ isActive }) =>
                  `text-sm font-medium tracking-wide transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-gold-400 after:transition-all after:duration-300 ${
                    isActive
                      ? 'after:w-full text-gold-400'
                      : `after:w-0 hover:after:w-full ${scrolled ? 'text-charcoal hover:text-plum-700' : 'text-white/90 hover:text-white'}`
                  }`
                }
              >
                {link.label}
              </NavLink>
            ),
          )}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <button
            onClick={toggleCart}
            className={`relative p-2 rounded-full transition-colors ${scrolled ? 'hover:bg-plum-50 text-charcoal' : 'hover:bg-white/10 text-white'}`}
            aria-label="Open cart"
          >
            <ShoppingBag size={20} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold-400 text-charcoal text-xs font-bold rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>

          {/* User */}
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                onBlur={() => setTimeout(() => setUserMenuOpen(false), 150)}
                className={`flex items-center gap-2 p-1.5 rounded-full transition-colors ${
                  scrolled ? 'hover:bg-plum-50 text-charcoal' : 'hover:bg-white/10 text-white'
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-luxury text-white text-xs font-bold flex items-center justify-center">
                  {user?.avatar}
                </div>
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 top-12 bg-white rounded-xl shadow-luxury py-2 min-w-[180px] animate-fade-in">
                  <div className="px-4 py-2 border-b border-plum-50">
                    <p className="text-sm font-semibold text-charcoal">{user?.name}</p>
                    <p className="text-xs text-plum-500 capitalize">{user?.membershipTier} member</p>
                  </div>
                  <Link to="/dashboard" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-charcoal hover:bg-blush hover:text-plum-700 transition-colors">
                    <User size={15} /> Dashboard
                  </Link>
                  <Link to="/membership" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-charcoal hover:bg-blush hover:text-plum-700 transition-colors">
                    <Heart size={15} /> My Membership
                  </Link>
                  <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/dashboard"
              className={`hidden sm:flex btn-primary py-2 px-5 text-sm ${!scrolled ? '!bg-white/15 !border !border-white/30 hover:!bg-white/25 !shadow-none' : ''}`}
            >
              Sign In
            </Link>
          )}

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-full transition-colors ${scrolled ? 'text-charcoal hover:bg-plum-50' : 'text-white hover:bg-white/10'}`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white shadow-luxury border-t border-plum-50 animate-fade-in">
          <div className="section-container py-4 flex flex-col gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <p className="px-3 py-2 text-xs font-bold tracking-widest uppercase text-plum-400">{link.label}</p>
                  {link.children.map((c) => (
                    <Link key={c.to} to={c.to} onClick={() => setMobileOpen(false)}
                      className="block px-5 py-2.5 text-sm text-charcoal hover:text-plum-700 hover:bg-blush rounded-lg transition-colors">
                      {c.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link key={link.to} to={link.to!} onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium text-charcoal hover:text-plum-700 hover:bg-blush rounded-lg transition-colors">
                  {link.label}
                </Link>
              ),
            )}
            <div className="pt-2 border-t border-plum-50 mt-2 flex flex-col gap-2">
              <Link to="/appointments" onClick={() => setMobileOpen(false)} className="btn-primary text-center text-sm py-3">
                Book a Session
              </Link>
              <Link to="/membership" onClick={() => setMobileOpen(false)} className="btn-outline text-center text-sm py-3">
                Subscribe to a Plan
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
