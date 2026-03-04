import { CheckCircle, Crown, Star } from 'lucide-react'
import { membershipPlans } from '../../data/content'
import { formatNaira, PAYSTACK_PUBLIC_KEY, generateRef, initiatePayment, toKobo } from '../../utils/paystack'
import { useAuth } from '../../context/AuthContext'
import type { MembershipTier } from '../../types'

const tierIcons: Record<MembershipTier, string> = {
  free: '🌱',
  blossom: '🌸',
  ember: '🔥',
  luminary: '✨',
}

interface Props {
  annual?: boolean
}

export default function MembershipPlans({ annual = false }: Props) {
  const { user, upgradeMembership, isAuthenticated } = useAuth()

  const handleSubscribe = (tier: MembershipTier, price: number) => {
    if (!isAuthenticated) {
      alert('Please sign in to subscribe.')
      return
    }
    if (price === 0) {
      upgradeMembership(tier)
      return
    }

    const email = user?.email ?? ''
    const amount = annual
      ? (membershipPlans.find((p) => p.id === tier)?.annualPrice ?? price)
      : price

    initiatePayment({
      email,
      amount: toKobo(amount),
      currency: 'NGN',
      ref: generateRef(),
      publicKey: PAYSTACK_PUBLIC_KEY,
      metadata: { membershipTier: tier, billing: annual ? 'annual' : 'monthly' },
      onSuccess: (tx) => {
        alert(`Subscription successful! Welcome to ${tier}. Ref: ${tx.reference}`)
        upgradeMembership(tier)
      },
      onClose: () => {},
    })
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {membershipPlans.map((plan) => {
        const isCurrentPlan = user?.membershipTier === plan.id
        const displayPrice = annual ? (plan.annualPrice ?? plan.price) : plan.price
        const monthlyEquivalent = annual && plan.annualPrice
          ? Math.round(plan.annualPrice / 12)
          : plan.price

        return (
          <div
            key={plan.id}
            className={`relative rounded-3xl overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-1 ${
              plan.highlight
                ? 'bg-gradient-luxury text-white shadow-luxury scale-[1.02]'
                : 'bg-white text-charcoal shadow-card hover:shadow-luxury'
            }`}
          >
            {/* Badge */}
            {plan.badge && (
              <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider ${
                plan.highlight
                  ? 'bg-gold-400 text-charcoal'
                  : plan.id === 'luminary'
                  ? 'bg-charcoal text-gold-300'
                  : 'bg-plum-100 text-plum-700'
              }`}>
                {plan.badge}
              </div>
            )}

            <div className="p-7 flex flex-col flex-1">
              {/* Icon & name */}
              <div className="text-3xl mb-4">{tierIcons[plan.id]}</div>
              <p className={`text-xs font-bold tracking-widest uppercase mb-1 ${plan.highlight ? 'text-gold-300' : 'text-plum-400'}`}>
                {plan.name}
              </p>
              <p className={`text-sm mb-5 ${plan.highlight ? 'text-white/70' : 'text-charcoal/55'}`}>
                {plan.tagline}
              </p>

              {/* Price */}
              <div className="mb-6">
                {plan.price === 0 ? (
                  <div className="font-serif text-4xl font-bold">Free</div>
                ) : (
                  <>
                    <div className={`font-serif text-3xl font-bold ${plan.highlight ? 'text-white' : 'text-plum-700'}`}>
                      {annual ? formatNaira(monthlyEquivalent) : formatNaira(displayPrice)}
                      <span className={`text-sm font-normal ml-1 ${plan.highlight ? 'text-white/60' : 'text-charcoal/50'}`}>/mo</span>
                    </div>
                    {annual && plan.annualPrice && (
                      <p className={`text-xs mt-1 ${plan.highlight ? 'text-gold-300' : 'text-green-600'}`}>
                        Billed {formatNaira(plan.annualPrice)}/year · Save {Math.round((1 - plan.annualPrice / (plan.price * 12)) * 100)}%
                      </p>
                    )}
                  </>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-2.5 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    {plan.highlight ? (
                      <Star size={14} className="text-gold-300 flex-shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle size={14} className="text-gold-500 flex-shrink-0 mt-0.5" />
                    )}
                    <span className={plan.highlight ? 'text-white/80' : 'text-charcoal/70'}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => handleSubscribe(plan.id, plan.price)}
                disabled={isCurrentPlan}
                className={`w-full py-3.5 rounded-full font-semibold text-sm tracking-wide transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${
                  isCurrentPlan
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : plan.highlight
                    ? 'bg-gold-400 hover:bg-gold-300 text-charcoal shadow-gold hover:shadow-lg'
                    : plan.id === 'luminary'
                    ? 'bg-charcoal hover:bg-plum-900 text-white'
                    : 'bg-plum-700 hover:bg-plum-800 text-white'
                }`}
              >
                {isCurrentPlan ? (
                  <><CheckCircle size={15} /> Current Plan</>
                ) : plan.price === 0 ? (
                  'Get Started Free'
                ) : (
                  <><Crown size={15} /> Choose {plan.name}</>
                )}
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
