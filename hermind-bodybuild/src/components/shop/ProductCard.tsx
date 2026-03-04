import { useState } from 'react'
import { ShoppingBag, Star, Heart } from 'lucide-react'
import type { Product } from '../../types'
import { useCart } from '../../context/CartContext'
import { formatNaira } from '../../utils/paystack'

interface Props {
  product: Product
  onView?: (product: Product) => void
}

export default function ProductCard({ product, onView }: Props) {
  const { addItem, openCart } = useCart()
  const [wishlist, setWishlist] = useState(false)
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[2] ?? undefined)
  const [addedAnim, setAddedAnim] = useState(false)

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    addItem(product, selectedSize)
    openCart()
    setAddedAnim(true)
    setTimeout(() => setAddedAnim(false), 1200)
  }

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null

  return (
    <div
      className="card-luxury group cursor-pointer flex flex-col"
      onClick={() => onView?.(product)}
    >
      {/* Product image area */}
      <div
        className="relative h-56 flex items-center justify-center overflow-hidden"
        style={{ background: product.images[0] }}
      >
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className={`px-2.5 py-1 text-[10px] font-bold tracking-wider rounded-full ${
              product.badge === 'Bestseller' ? 'bg-gold-400 text-charcoal' :
              product.badge === 'New' ? 'bg-plum-700 text-white' :
              product.badge === 'Limited' ? 'bg-red-500 text-white' :
              product.badge === 'Exclusive' ? 'bg-charcoal text-gold-300' :
              'bg-plum-500 text-white'
            }`}>
              {product.badge}
            </span>
          )}
          {discount && (
            <span className="px-2.5 py-1 text-[10px] font-bold tracking-wider rounded-full bg-green-600 text-white">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={(e) => { e.stopPropagation(); setWishlist(!wishlist) }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center transition-all hover:scale-110"
          aria-label="Wishlist"
        >
          <Heart size={15} className={wishlist ? 'fill-plum-600 text-plum-600' : 'text-charcoal/40'} />
        </button>

        {/* Product icon if no real image */}
        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <ShoppingBag size={24} className="text-white/70" />
        </div>
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-[10px] text-charcoal/40 tracking-widest uppercase mb-1">{product.brand}</p>
        <h3 className="font-serif font-semibold text-charcoal mb-1 group-hover:text-plum-700 transition-colors line-clamp-2 text-base">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <Star size={11} className="fill-gold-400 text-gold-400" />
          <span className="text-xs font-medium text-charcoal/70">{product.rating}</span>
          <span className="text-xs text-charcoal/35">({product.reviews})</span>
        </div>

        {/* Size picker */}
        {product.sizes && (
          <div className="flex gap-1.5 mb-4 flex-wrap">
            {product.sizes.slice(0, 5).map((sz) => (
              <button
                key={sz}
                onClick={(e) => { e.stopPropagation(); setSelectedSize(sz) }}
                className={`w-7 h-7 rounded-md text-[10px] font-medium border transition-all ${
                  selectedSize === sz
                    ? 'border-plum-700 bg-plum-700 text-white'
                    : 'border-charcoal/20 text-charcoal/60 hover:border-plum-400'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        )}

        {/* Price & CTA */}
        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="font-bold text-plum-700 text-base">{formatNaira(product.price)}</span>
            {product.originalPrice && (
              <span className="text-xs text-charcoal/35 line-through ml-2">{formatNaira(product.originalPrice)}</span>
            )}
          </div>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full transition-all duration-300 ${
              addedAnim
                ? 'bg-green-500 text-white scale-95'
                : 'bg-plum-700 hover:bg-plum-800 text-white'
            }`}
          >
            <ShoppingBag size={13} />
            {addedAnim ? 'Added!' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  )
}
