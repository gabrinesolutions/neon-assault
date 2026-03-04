import { useState, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { products } from '../data/products'
import ProductCard from '../components/shop/ProductCard'
import type { Product, ProductCategory } from '../types'
import { formatNaira } from '../utils/paystack'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
]

export default function Shop() {
  const { category } = useParams<{ category?: ProductCategory }>()
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000])
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    let list = category ? products.filter((p) => p.category === category) : products
    if (search) list = list.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()))
    list = list.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])
    switch (sort) {
      case 'price-asc':  return [...list].sort((a, b) => a.price - b.price)
      case 'price-desc': return [...list].sort((a, b) => b.price - a.price)
      case 'rating':     return [...list].sort((a, b) => b.rating - a.rating)
      default:           return list
    }
  }, [category, search, sort, priceRange])

  const pageTitle = category === 'lingerie' ? 'Lingerie Collection' : category === 'perfume' ? 'Perfume Collection' : 'The Boutique'
  const pageDesc = category === 'lingerie'
    ? 'Exquisite lingerie crafted from the finest fabrics for the woman who demands perfection.'
    : category === 'perfume'
    ? 'Signature fragrances that tell your story — sensual, powerful, and entirely yours.'
    : 'Luxury lingerie and premium fragrances curated for the discerning woman.'

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Hero banner */}
      <div className="bg-gradient-luxury py-16 text-center text-white">
        <div className="section-container">
          <span className="inline-block px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs tracking-widest uppercase mb-4">
            {category ? `Shop · ${category}` : 'Shop All'}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">{pageTitle}</h1>
          <div className="w-16 h-0.5 bg-gold-400 mx-auto mb-4" />
          <p className="text-white/70 max-w-lg mx-auto">{pageDesc}</p>
        </div>
      </div>

      <div className="section-container py-10">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products…"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-plum-100 bg-white focus:outline-none focus:ring-2 focus:ring-plum-300 text-sm"
            />
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium transition-colors ${showFilters ? 'border-plum-700 bg-plum-700 text-white' : 'border-plum-200 bg-white text-charcoal hover:border-plum-400'}`}
          >
            <SlidersHorizontal size={16} /> Filters
          </button>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-5 py-3 rounded-xl border border-plum-100 bg-white text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-plum-300"
          >
            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          <span className="text-sm text-charcoal/50 self-center">{filtered.length} items</span>
        </div>

        {/* Expandable filters */}
        {showFilters && (
          <div className="bg-white rounded-2xl p-6 mb-8 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-charcoal">Price Range</h3>
              <button onClick={() => setPriceRange([0, 200000])} className="text-xs text-plum-500 hover:underline">Reset</button>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-charcoal/60">{formatNaira(priceRange[0])}</span>
              <input type="range" min={0} max={200000} step={5000}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                className="flex-1 accent-plum-700"
              />
              <span className="text-sm text-charcoal/60">{formatNaira(priceRange[1])}</span>
            </div>
          </div>
        )}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-serif text-2xl text-charcoal/40">No products found</p>
            <button onClick={() => { setSearch(''); setPriceRange([0, 200000]) }} className="mt-4 btn-outline text-sm">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onView={setSelectedProduct} />
            ))}
          </div>
        )}
      </div>

      {/* Product detail modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-luxury">
            <div className="flex items-start justify-between p-6 border-b border-plum-50">
              <div>
                <p className="text-xs text-charcoal/40 uppercase tracking-wider">{selectedProduct.brand}</p>
                <h2 className="font-serif text-2xl font-bold text-charcoal">{selectedProduct.name}</h2>
              </div>
              <button onClick={() => setSelectedProduct(null)} className="p-2 rounded-full hover:bg-plum-50 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-6">
              <div
                className="h-64 rounded-2xl mb-6 flex items-center justify-center"
                style={{ background: selectedProduct.images[0] }}
              />
              <p className="text-charcoal/70 leading-relaxed mb-4">{selectedProduct.description}</p>
              <ul className="space-y-1 mb-6">
                {selectedProduct.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-charcoal/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />{f}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl font-bold text-plum-700">{formatNaira(selectedProduct.price)}</span>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="btn-primary"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
