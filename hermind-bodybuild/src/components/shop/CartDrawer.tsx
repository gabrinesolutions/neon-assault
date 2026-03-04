import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatNaira, PAYSTACK_PUBLIC_KEY, generateRef, initiatePayment, toKobo } from '../../utils/paystack'
import { useAuth } from '../../context/AuthContext'
import { useState } from 'react'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const [checkoutEmail, setCheckoutEmail] = useState(user?.email ?? '')
  const [showEmailPrompt, setShowEmailPrompt] = useState(false)

  const handleCheckout = () => {
    if (!checkoutEmail) {
      setShowEmailPrompt(true)
      return
    }
    initiatePayment({
      email: checkoutEmail,
      amount: toKobo(subtotal),
      currency: 'NGN',
      ref: generateRef(),
      publicKey: PAYSTACK_PUBLIC_KEY,
      metadata: { items: items.map((i) => ({ id: i.product.id, qty: i.quantity })) },
      onSuccess: (tx) => {
        alert(`Payment successful! Reference: ${tx.reference}`)
        clearCart()
        closeCart()
      },
      onClose: () => {},
    })
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-charcoal/50 backdrop-blur-sm z-40 animate-fade-in"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 shadow-luxury flex flex-col transition-transform duration-500 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-plum-50">
          <div className="flex items-center gap-3">
            <ShoppingBag size={18} className="text-plum-700" />
            <h2 className="font-serif text-lg font-semibold text-charcoal">My Cart</h2>
            {items.length > 0 && (
              <span className="w-5 h-5 rounded-full bg-plum-700 text-white text-xs font-bold flex items-center justify-center">
                {items.reduce((a, i) => a + i.quantity, 0)}
              </span>
            )}
          </div>
          <button onClick={closeCart} className="p-2 rounded-full hover:bg-plum-50 transition-colors">
            <X size={18} className="text-charcoal/50" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto scrollbar-hide px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="w-20 h-20 rounded-full bg-plum-50 flex items-center justify-center mb-4">
                <ShoppingBag size={30} className="text-plum-200" />
              </div>
              <p className="font-serif text-lg text-charcoal/60">Your cart is empty</p>
              <p className="text-sm text-charcoal/40 mt-1">Discover our luxury collections</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.product.id + (item.selectedSize ?? '')} className="flex gap-4 p-3 rounded-xl bg-cream">
                  {/* Product swatch */}
                  <div
                    className="w-16 h-16 rounded-lg flex-shrink-0"
                    style={{ background: item.product.images[0] }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-charcoal/40">{item.product.brand}</p>
                    <p className="font-medium text-sm text-charcoal truncate">{item.product.name}</p>
                    {item.selectedSize && (
                      <p className="text-xs text-plum-500 mt-0.5">Size: {item.selectedSize}</p>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 bg-white rounded-full px-1 py-0.5 border border-plum-100">
                        <button
                          onClick={() => updateQty(item.product.id, item.quantity - 1, item.selectedSize)}
                          className="w-6 h-6 rounded-full hover:bg-plum-50 flex items-center justify-center transition-colors"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="text-xs font-bold text-charcoal w-5 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.product.id, item.quantity + 1, item.selectedSize)}
                          className="w-6 h-6 rounded-full hover:bg-plum-50 flex items-center justify-center transition-colors"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-plum-700">
                          {formatNaira(item.product.price * item.quantity)}
                        </span>
                        <button
                          onClick={() => removeItem(item.product.id, item.selectedSize)}
                          className="p-1 text-charcoal/30 hover:text-red-400 transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-plum-50 px-6 py-5">
            {showEmailPrompt && (
              <div className="mb-4">
                <label className="text-xs text-charcoal/60 uppercase tracking-wide font-medium block mb-1.5">
                  Enter your email to proceed
                </label>
                <input
                  type="email"
                  value={checkoutEmail}
                  onChange={(e) => setCheckoutEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-plum-200 text-sm focus:outline-none focus:ring-2 focus:ring-plum-300"
                  placeholder="your@email.com"
                />
              </div>
            )}

            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-charcoal/60">Subtotal</span>
              <span className="font-bold text-lg font-serif text-plum-700">{formatNaira(subtotal)}</span>
            </div>
            <button onClick={handleCheckout} className="btn-primary w-full">
              Checkout with Paystack
            </button>
            <p className="text-center text-xs text-charcoal/40 mt-3">
              Secured by Paystack · 256-bit SSL encryption
            </p>
          </div>
        )}
      </div>
    </>
  )
}
