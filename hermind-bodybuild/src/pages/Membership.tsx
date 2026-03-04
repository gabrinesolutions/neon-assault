import { useState } from 'react'
import MembershipPlans from '../components/membership/MembershipPlans'
import { Shield, Zap, Heart, Gift } from 'lucide-react'

const perks = [
  { icon: Shield, title: 'Cancel Anytime', desc: 'No lock-in contracts. Your journey, your terms.' },
  { icon: Zap, title: 'Instant Access', desc: 'Unlock your content library and perks immediately.' },
  { icon: Heart, title: 'Dedicated Support', desc: 'A personal wellness advisor for premium tiers.' },
  { icon: Gift, title: 'Monthly Surprises', desc: 'Exclusive member gifts and curated product treats.' },
]

export default function Membership() {
  const [annual, setAnnual] = useState(false)

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Header */}
      <div className="bg-gradient-luxury py-20 text-center text-white">
        <div className="section-container">
          <span className="inline-block px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs tracking-widest uppercase mb-4">
            Membership
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            Invest in Your{' '}
            <span className="italic text-gold-300">Most Radiant Self</span>
          </h1>
          <div className="w-16 h-0.5 bg-gold-400 mx-auto mb-6" />
          <p className="text-white/70 max-w-xl mx-auto mb-8">
            Choose the membership that matches your journey.
            Every tier unlocks deeper healing, greater luxury, and more of what you deserve.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-1.5">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${!annual ? 'bg-white text-plum-700' : 'text-white/70 hover:text-white'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all ${annual ? 'bg-white text-plum-700' : 'text-white/70 hover:text-white'}`}
            >
              Annual
              <span className="bg-gold-400 text-charcoal text-[10px] font-bold px-2 py-0.5 rounded-full">Save 17%</span>
            </button>
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="section-container py-16">
        <MembershipPlans annual={annual} />
      </div>

      {/* Perks */}
      <div className="bg-white py-16">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-charcoal">
              Every Membership Includes
            </h2>
            <div className="gold-divider mt-4" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {perks.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-6 rounded-2xl bg-cream hover:bg-blush/30 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-gradient-luxury flex items-center justify-center mx-auto mb-4">
                  <Icon size={20} className="text-gold-300" />
                </div>
                <h3 className="font-semibold text-charcoal mb-2">{title}</h3>
                <p className="text-sm text-charcoal/55 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ section */}
      <div className="section-container py-16">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-charcoal text-center mb-10">
            Frequently Asked Questions
          </h2>
          {[
            {
              q: 'Can I change my plan?',
              a: 'Yes — you can upgrade or downgrade your membership at any time. Upgrades take effect immediately; downgrades take effect at the end of your current billing period.',
            },
            {
              q: 'How do I access the content library?',
              a: 'Once you subscribe, your dashboard will give you instant access to all content available at your tier level and below.',
            },
            {
              q: 'Are counselling sessions confidential?',
              a: 'Absolutely. All sessions with our therapists are strictly confidential and governed by professional ethical standards.',
            },
            {
              q: 'Do you offer refunds?',
              a: 'We offer a 7-day satisfaction guarantee on new subscriptions. Contact our team within 7 days of subscribing for a full refund.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="border-b border-plum-100 py-5">
              <h3 className="font-semibold text-charcoal mb-2">{q}</h3>
              <p className="text-sm text-charcoal/60 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
