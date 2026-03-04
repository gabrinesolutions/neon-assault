import { Link } from 'react-router-dom'
import { Heart, Sparkles, ShoppingBag, Droplets, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Heart,
    title: 'Talk to a Counsellor',
    description:
      'Confidential, compassionate therapy with licensed specialists in women\'s emotional wellness, marriage support, and life transitions.',
    cta: 'Book a Session',
    to: '/appointments',
    accent: 'from-plum-700 to-plum-500',
    tag: 'Most Popular',
  },
  {
    icon: Sparkles,
    title: 'Book a Spa Session',
    description:
      'Immerse yourself in a world of indulgence. Our curated spa experiences are designed to restore, renew, and re-energise your mind and body.',
    cta: 'Reserve Your Spa Day',
    to: '/appointments',
    accent: 'from-gold-600 to-gold-400',
    tag: 'Luxury Experience',
  },
  {
    icon: ShoppingBag,
    title: 'Shop Lingerie',
    description:
      'Discover a handpicked collection of premium lingerie crafted from the finest fabrics. Because confidence begins with what you wear closest to your skin.',
    cta: 'Explore Collection',
    to: '/shop/lingerie',
    accent: 'from-plum-500 to-blush-dark',
    tag: 'Premium Collection',
  },
  {
    icon: Droplets,
    title: 'Shop Perfume',
    description:
      'Curated fragrances from the world\'s most distinguished perfumers. Find the scent that tells your story — bold, sensual, and entirely yours.',
    cta: 'Discover Fragrances',
    to: '/shop/perfume',
    accent: 'from-gold-500 to-gold-300',
    tag: 'Signature Scents',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-cream">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="tag-plum">Our Services</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-charcoal mt-4 mb-4">
            Everything She{' '}
            <span className="italic text-plum-700">Deserves</span>
          </h2>
          <div className="gold-divider" />
          <p className="text-charcoal/60 max-w-xl mx-auto mt-4 leading-relaxed">
            From healing conversations to sensory luxury — we curate every experience
            for the woman who refuses to choose between her wellbeing and her pleasure.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc) => {
            const Icon = svc.icon
            return (
              <div
                key={svc.title}
                className="card-luxury group cursor-pointer flex flex-col"
              >
                {/* Gradient top accent */}
                <div className={`h-1.5 bg-gradient-to-r ${svc.accent}`} />

                <div className="p-7 flex flex-col flex-1">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${svc.accent} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={22} className="text-white" />
                  </div>

                  {/* Tag */}
                  <span className="tag-gold text-[10px] mb-3">{svc.tag}</span>

                  {/* Title */}
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-3 group-hover:text-plum-700 transition-colors">
                    {svc.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-charcoal/60 leading-relaxed flex-1 mb-6">
                    {svc.description}
                  </p>

                  {/* CTA */}
                  <Link
                    to={svc.to}
                    className="flex items-center gap-2 text-plum-700 hover:text-plum-900 font-medium text-sm transition-colors group/cta"
                  >
                    {svc.cta}
                    <ArrowRight size={14} className="group-hover/cta:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
