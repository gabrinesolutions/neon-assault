import { Link } from 'react-router-dom'
import { ChevronDown, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-luxury" />

      {/* Decorative orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-plum-500/20 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-gold-400/15 blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-plum-800/20 blur-[100px]" />

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(201,168,76,0.8) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 section-container text-center py-32">
        <div className="max-w-4xl mx-auto">
          {/* Eyebrow label */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8 animate-fade-in">
            <Sparkles size={14} className="text-gold-300" />
            <span className="text-xs text-white/90 tracking-widest uppercase font-medium">Wellness · Luxury · Transformation</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 animate-fade-up">
            For the Woman Who{' '}
            <span className="italic text-gold-300">Deserves</span>{' '}
            It All
          </h1>

          {/* Sub-headline */}
          <p className="text-lg sm:text-xl text-white/75 leading-relaxed max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            A luxury sanctuary where emotional wellness, marriage support, and premium lifestyle meet.
            Because the most powerful thing you can invest in is yourself.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <Link to="/appointments" className="btn-gold text-base px-10 py-4 min-w-[200px]">
              Book a Session
            </Link>
            <Link
              to="/membership"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 border-2 border-white/40 hover:border-white text-white hover:bg-white/10 font-medium tracking-wide rounded-full transition-all duration-300 min-w-[200px]"
            >
              Subscribe to a Plan
            </Link>
          </div>

          {/* Stats row */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-up" style={{ animationDelay: '0.6s' }}>
            {[
              { value: '2,500+', label: 'Women Served' },
              { value: '98%', label: 'Satisfaction Rate' },
              { value: '50+', label: 'Expert Therapists' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-serif text-2xl sm:text-3xl font-bold text-gold-300">{value}</p>
                <p className="text-xs text-white/60 tracking-wide mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors animate-float"
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-widest uppercase">Explore</span>
        <ChevronDown size={18} />
      </a>
    </section>
  )
}
