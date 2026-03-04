import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { testimonials } from '../../data/testimonials'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < rating ? 'text-gold-400' : 'text-charcoal/20'}>★</span>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const count = testimonials.length

  const prev = () => setActive((a) => (a - 1 + count) % count)
  const next = () => setActive((a) => (a + 1) % count)

  const t = testimonials[active]

  return (
    <section id="testimonials" className="py-24 bg-gradient-luxury relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/3 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold-400/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest uppercase bg-white/10 text-gold-300 rounded-full border border-white/15">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mt-4 mb-4">
            Stories of{' '}
            <span className="italic text-gold-300">Transformation</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-gold-400 to-gold-200 mx-auto" />
        </div>

        {/* Main testimonial */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/8 backdrop-blur-sm border border-white/15 rounded-3xl p-8 sm:p-12 text-center relative">
            {/* Big quote mark */}
            <div className="absolute top-6 left-8 opacity-20">
              <Quote size={40} className="text-gold-400" />
            </div>

            {/* Avatar */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg shadow-gold">
              {t.avatar}
            </div>

            {/* Stars */}
            <div className="flex justify-center mb-5">
              <StarRating rating={t.rating} />
            </div>

            {/* Quote */}
            <blockquote className="font-serif text-xl sm:text-2xl italic text-white/90 leading-relaxed mb-7">
              "{t.quote}"
            </blockquote>

            {/* Attribution */}
            <div>
              <p className="font-semibold text-white">{t.name}</p>
              <p className="text-xs text-gold-300 tracking-wide mt-1">{t.title}</p>
              <span className="inline-block mt-3 px-3 py-1 bg-gold-400/15 border border-gold-400/30 rounded-full text-xs text-gold-300">
                {t.service}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-gold-400 hover:text-gold-400 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === active ? 'w-6 h-2 bg-gold-400' : 'w-2 h-2 bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-gold-400 hover:text-gold-400 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Mini cards — other testimonials */}
        <div className="mt-12 grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {testimonials
            .filter((_, i) => i !== active)
            .slice(0, 3)
            .map((item) => (
              <div
                key={item.id}
                onClick={() => setActive(testimonials.indexOf(item))}
                className="bg-white/5 border border-white/10 rounded-2xl p-4 cursor-pointer hover:bg-white/10 hover:border-gold-400/30 transition-all"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-gold-400/20 flex items-center justify-center text-gold-300 text-xs font-bold">
                    {item.avatar}
                  </div>
                  <div>
                    <p className="text-white text-xs font-medium">{item.name}</p>
                    <StarRating rating={item.rating} />
                  </div>
                </div>
                <p className="text-white/50 text-xs leading-relaxed line-clamp-2 italic">"{item.quote}"</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}
