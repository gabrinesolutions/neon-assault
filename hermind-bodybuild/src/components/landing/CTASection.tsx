import { Link } from 'react-router-dom'
import { Calendar, Crown } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="py-24 bg-ivory">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Book a session */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-luxury text-white p-10 flex flex-col justify-between min-h-[280px]">
            {/* Decorative circle */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/5 rounded-full" />
            <div className="absolute -bottom-12 -left-8 w-40 h-40 bg-gold-400/10 rounded-full" />

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-5">
                <Calendar size={22} className="text-gold-300" />
              </div>
              <h3 className="font-serif text-3xl font-bold mb-3">
                Begin Your <span className="italic text-gold-300">Healing Journey</span>
              </h3>
              <p className="text-white/70 text-sm leading-relaxed max-w-sm">
                Connect with a licensed therapist or wellness coach today.
                Your first consultation is a step toward the life you deserve.
              </p>
            </div>
            <Link
              to="/appointments"
              className="relative z-10 mt-8 btn-gold self-start"
            >
              Book a Session
            </Link>
          </div>

          {/* Subscribe */}
          <div className="relative rounded-3xl overflow-hidden bg-cream border-2 border-gold-200 text-charcoal p-10 flex flex-col justify-between min-h-[280px]">
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-gold-100/40 rounded-full" />

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-gold-100 flex items-center justify-center mb-5">
                <Crown size={22} className="text-gold-600" />
              </div>
              <h3 className="font-serif text-3xl font-bold mb-3 text-charcoal">
                Join Our{' '}
                <span className="italic text-plum-700">Membership</span>
              </h3>
              <p className="text-charcoal/65 text-sm leading-relaxed max-w-sm">
                Unlock unlimited access to therapy sessions, masterclasses, the content library,
                and exclusive member pricing — starting from ₦15,000/month.
              </p>
            </div>
            <Link
              to="/membership"
              className="relative z-10 mt-8 btn-primary self-start"
            >
              Subscribe to a Plan
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
