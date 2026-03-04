import { CheckCircle } from 'lucide-react'

const pillars = [
  { title: 'Emotional Wellness', desc: 'Licensed therapists and coaches dedicated to women\'s mental and emotional health.' },
  { title: 'Marriage Support', desc: 'Evidence-based couples therapy and marriage enrichment programmes.' },
  { title: 'Luxury Retail', desc: 'Curated lingerie and perfumes that celebrate femininity in its fullest expression.' },
  { title: 'Community', desc: 'A private community of aspirational women committed to growth and self-care.' },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — visual */}
          <div className="relative order-2 lg:order-1">
            {/* Main card */}
            <div className="relative rounded-3xl overflow-hidden shadow-luxury bg-gradient-luxury aspect-[4/5] max-w-md mx-auto">
              <div className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center">
                <div className="w-20 h-20 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center mb-5">
                  <span className="font-serif text-3xl font-bold text-gold-300">H</span>
                </div>
                <h3 className="font-serif text-3xl font-bold text-white mb-3">HerMind</h3>
                <p className="text-xs text-gold-300 tracking-[0.3em] uppercase mb-6">& BodyBuild</p>
                <p className="text-white/70 text-sm leading-relaxed italic">
                  "A sanctuary for the modern woman who refuses to choose between her healing and her luxury."
                </p>
              </div>
            </div>

            {/* Floating stat cards */}
            <div className="absolute -bottom-6 -right-4 sm:right-8 bg-white rounded-2xl shadow-luxury p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center">
                <span className="text-gold-600 font-bold text-sm">★</span>
              </div>
              <div>
                <p className="font-semibold text-charcoal text-sm">4.9 / 5.0</p>
                <p className="text-xs text-charcoal/50">2,500+ reviews</p>
              </div>
            </div>

            <div className="absolute -top-4 -left-4 sm:left-6 bg-gradient-to-r from-plum-700 to-plum-500 rounded-2xl shadow-luxury p-4 text-white">
              <p className="text-2xl font-bold font-serif">5+</p>
              <p className="text-xs text-white/70">Years of Impact</p>
            </div>
          </div>

          {/* Right — text */}
          <div className="order-1 lg:order-2">
            <span className="tag-plum">Who We Are</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-charcoal mt-4 mb-2 leading-tight">
              Where Healing Meets{' '}
              <span className="italic text-plum-700">Luxury</span>
            </h2>
            <div className="w-16 h-0.5 bg-gradient-to-r from-gold-400 to-gold-200 mt-4 mb-6" />

            <p className="text-charcoal/65 leading-relaxed mb-5">
              HerMind &amp; BodyBuild was founded on a simple but radical belief: that every woman deserves
              a space where her emotional health is treated with the same care and investment as the finest luxury.
            </p>
            <p className="text-charcoal/65 leading-relaxed mb-8">
              We are more than a wellness platform. We are a movement — built for aspirational, high-achieving
              women who know that true luxury begins from within, and radiates outward.
            </p>

            {/* Pillars */}
            <div className="grid sm:grid-cols-2 gap-4">
              {pillars.map(({ title, desc }) => (
                <div key={title} className="flex gap-3 p-4 rounded-xl bg-cream hover:bg-blush/40 transition-colors">
                  <CheckCircle size={18} className="text-gold-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-charcoal">{title}</p>
                    <p className="text-xs text-charcoal/55 mt-0.5 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
