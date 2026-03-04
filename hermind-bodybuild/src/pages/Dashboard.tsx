import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import { Calendar, BookOpen, ShoppingBag, Crown, Settings, LogOut, Heart, ChevronRight } from 'lucide-react'
import { membershipPlans } from '../data/content'
import { formatNaira } from '../utils/paystack'

const tierColors: Record<string, string> = {
  free:      'from-gray-400 to-gray-600',
  blossom:   'from-pink-400 to-rose-500',
  ember:     'from-plum-600 to-plum-800',
  luminary:  'from-gold-500 to-gold-700',
}

function AuthForm() {
  const { login, register } = useAuth()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      if (mode === 'login') {
        await login(form.email, form.password)
      } else {
        await register(form.name, form.email, form.password)
      }
      navigate('/dashboard')
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-luxury flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-luxury p-8 sm:p-12 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl font-bold text-plum-700">HerMind</h1>
          <p className="text-xs text-gold-500 tracking-[0.3em] uppercase mt-1">& BodyBuild</p>
        </div>

        <div className="flex bg-cream rounded-full p-1 mb-8">
          {(['login', 'register'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex-1 py-2.5 rounded-full text-sm font-medium transition-all capitalize ${
                mode === m ? 'bg-plum-700 text-white shadow-sm' : 'text-charcoal/60'
              }`}
            >
              {m === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          ))}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 mb-5">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-charcoal/60 uppercase tracking-wide mb-1.5">Full Name</label>
              <input
                type="text" required value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-plum-100 focus:outline-none focus:ring-2 focus:ring-plum-300 text-sm"
                placeholder="Your name"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-charcoal/60 uppercase tracking-wide mb-1.5">Email</label>
            <input
              type="email" required value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-plum-100 focus:outline-none focus:ring-2 focus:ring-plum-300 text-sm"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-charcoal/60 uppercase tracking-wide mb-1.5">Password</label>
            <input
              type="password" required value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-plum-100 focus:outline-none focus:ring-2 focus:ring-plum-300 text-sm"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full mt-2 disabled:opacity-60">
            {loading ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-xs text-charcoal/40 mt-6">
          Demo: use any email/password to sign in
        </p>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()

  if (!isAuthenticated) return <AuthForm />

  const plan = membershipPlans.find((p) => p.id === user?.membershipTier)

  const quickActions = [
    { icon: Calendar, label: 'Book Session', desc: 'Schedule with a therapist', to: '/appointments', color: 'bg-plum-50 text-plum-700' },
    { icon: BookOpen, label: 'Wellness Hub', desc: 'Access your content library', to: '/content', color: 'bg-gold-50 text-gold-700' },
    { icon: ShoppingBag, label: 'Shop', desc: 'Browse curated collections', to: '/shop', color: 'bg-blush text-plum-500' },
    { icon: Crown, label: 'Upgrade Plan', desc: 'Unlock more benefits', to: '/membership', color: 'bg-charcoal/5 text-charcoal' },
  ]

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="section-container py-10">
        {/* Welcome header */}
        <div className="bg-gradient-luxury rounded-3xl p-8 text-white mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/3 -translate-y-1/3" />
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-5 justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gold-400/20 border border-gold-400/30 flex items-center justify-center text-white font-bold text-lg">
                {user?.avatar ?? user?.name[0]}
              </div>
              <div>
                <p className="text-white/60 text-sm">Welcome back,</p>
                <h2 className="font-serif text-2xl font-bold">{user?.name}</h2>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${tierColors[user?.membershipTier ?? 'free']} text-white text-sm font-semibold capitalize`}>
                {user?.membershipTier} Member
              </div>
              <button
                onClick={() => { logout(); navigate('/') }}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                title="Sign out"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Current plan summary */}
        {plan && (
          <div className="bg-white rounded-2xl p-6 shadow-card mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-charcoal">My Membership</h3>
              <Link to="/membership" className="text-sm text-plum-600 hover:underline flex items-center gap-1">
                Manage <ChevronRight size={14} />
              </Link>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${tierColors[plan.id]} flex items-center justify-center text-2xl flex-shrink-0`}>
                {plan.id === 'free' ? '🌱' : plan.id === 'blossom' ? '🌸' : plan.id === 'ember' ? '🔥' : '✨'}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-bold text-charcoal">{plan.name}</p>
                  {plan.badge && <span className="tag-gold text-[10px]">{plan.badge}</span>}
                </div>
                <p className="text-sm text-charcoal/60">{plan.tagline}</p>
                <p className="text-xs text-charcoal/40 mt-1">
                  {plan.price === 0 ? 'Free plan' : `${formatNaira(plan.price)}/month`}
                </p>
              </div>
              {plan.id !== 'luminary' && (
                <Link to="/membership" className="btn-gold text-sm py-2.5">Upgrade</Link>
              )}
            </div>
          </div>
        )}

        {/* Quick actions */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {quickActions.map(({ icon: Icon, label, desc, to, color }) => (
            <Link
              key={label}
              to={to}
              className="card-luxury p-6 flex flex-col gap-3 hover:-translate-y-1 transition-all"
            >
              <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center`}>
                <Icon size={20} />
              </div>
              <div>
                <p className="font-semibold text-charcoal text-sm">{label}</p>
                <p className="text-xs text-charcoal/50 mt-0.5">{desc}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Recent activity placeholder */}
        <div className="bg-white rounded-2xl p-6 shadow-card">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-charcoal">Recent Activity</h3>
            <Settings size={16} className="text-charcoal/30 cursor-pointer hover:text-plum-500 transition-colors" />
          </div>
          <div className="space-y-4">
            {[
              { icon: Heart, label: 'Counselling session completed', date: '2 days ago', color: 'bg-plum-50 text-plum-500' },
              { icon: BookOpen, label: 'Read: The Art of Emotional Intelligence', date: '4 days ago', color: 'bg-gold-50 text-gold-600' },
              { icon: ShoppingBag, label: 'Ordered: Rose Noir Bridal Set', date: '1 week ago', color: 'bg-blush text-plum-500' },
            ].map(({ icon: Icon, label, date, color }) => (
              <div key={label} className="flex items-center gap-4 py-2.5 border-b border-plum-50 last:border-0">
                <div className={`w-9 h-9 rounded-full ${color} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={15} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-charcoal">{label}</p>
                  <p className="text-xs text-charcoal/40">{date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
