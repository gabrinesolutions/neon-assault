import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { contentItems } from '../data/content'
import ContentCard from '../components/content/ContentCard'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import type { ContentType } from '../types'

const categories = ['All', ...Array.from(new Set(contentItems.map((c) => c.category)))]
const types: { value: ContentType | 'all'; label: string }[] = [
  { value: 'all', label: 'All Types' },
  { value: 'article', label: 'Articles' },
  { value: 'video', label: 'Videos' },
  { value: 'audio', label: 'Audio' },
  { value: 'guide', label: 'Guides' },
  { value: 'course', label: 'Courses' },
]

export default function ContentLibrary() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeType, setActiveType] = useState<ContentType | 'all'>('all')
  const { isAuthenticated, user } = useAuth()

  const filtered = useMemo(() => {
    return contentItems.filter((item) => {
      const matchSearch = !search || item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      const matchCat = activeCategory === 'All' || item.category === activeCategory
      const matchType = activeType === 'all' || item.type === activeType
      return matchSearch && matchCat && matchType
    })
  }, [search, activeCategory, activeType])

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Header */}
      <div className="bg-gradient-luxury py-16 text-center text-white">
        <div className="section-container">
          <span className="inline-block px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs tracking-widest uppercase mb-4">
            Wellness Hub
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            Your Digital{' '}
            <span className="italic text-gold-300">Sanctuary</span>
          </h1>
          <div className="w-16 h-0.5 bg-gold-400 mx-auto mb-4" />
          <p className="text-white/70 max-w-lg mx-auto">
            Expert-curated articles, guided meditations, masterclasses and more —
            your personal wellness library, available wherever you are.
          </p>
        </div>
      </div>

      {/* Premium upsell if not subscribed */}
      {!isAuthenticated || user?.membershipTier === 'free' ? (
        <div className="bg-gradient-to-r from-gold-100 to-blush border-b border-gold-200">
          <div className="section-container py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-sm text-charcoal font-medium">
              ✨ Unlock 50+ premium articles, video courses, and guided sessions
            </p>
            <Link to="/membership" className="btn-primary text-sm py-2.5 px-6 whitespace-nowrap">
              Upgrade Membership
            </Link>
          </div>
        </div>
      ) : null}

      <div className="section-container py-10">
        {/* Search & filters */}
        <div className="flex flex-col gap-5 mb-8">
          <div className="relative max-w-lg">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles, topics, guides…"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-plum-100 bg-white focus:outline-none focus:ring-2 focus:ring-plum-300 text-sm"
            />
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-plum-700 text-white shadow-sm'
                    : 'bg-white text-charcoal/60 hover:bg-plum-50 hover:text-plum-700 border border-plum-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Type filter */}
          <div className="flex flex-wrap gap-2">
            {types.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => setActiveType(value)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeType === value
                    ? 'bg-gold-400 text-charcoal'
                    : 'bg-white text-charcoal/50 hover:bg-gold-50 hover:text-gold-700 border border-gold-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="font-serif text-2xl text-charcoal/40">Nothing found</p>
            <button onClick={() => { setSearch(''); setActiveCategory('All'); setActiveType('all') }}
              className="mt-4 btn-outline text-sm">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((item) => (
              <ContentCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
