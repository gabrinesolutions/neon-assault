import { useState } from 'react'
import { Calendar, Clock, DollarSign, CheckCircle } from 'lucide-react'
import { services } from '../data/content'
import CalendlyWidget from '../components/appointments/CalendlyWidget'
import { formatNaira } from '../utils/paystack'
import type { Service } from '../types'

const typeColors: Record<string, string> = {
  counselling: 'from-plum-700 to-plum-500',
  spa:         'from-gold-600 to-gold-400',
  coaching:    'from-plum-500 to-blush-dark',
  consultation:'from-charcoal to-plum-800',
}

const typeIcons: Record<string, string> = {
  counselling: '🧠',
  spa:         '✨',
  coaching:    '🌟',
  consultation:'💬',
}

export default function Appointments() {
  const [selected, setSelected] = useState<Service | null>(null)

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Header */}
      <div className="bg-gradient-luxury py-16 text-center text-white">
        <div className="section-container">
          <span className="inline-block px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs tracking-widest uppercase mb-4">
            Appointments
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            Book Your <span className="italic text-gold-300">Experience</span>
          </h1>
          <div className="w-16 h-0.5 bg-gold-400 mx-auto mb-4" />
          <p className="text-white/70 max-w-lg mx-auto">
            Choose a service and schedule your session with our expert team.
            All appointments are confirmed instantly via Calendly.
          </p>
        </div>
      </div>

      <div className="section-container py-12">
        {selected ? (
          <div className="max-w-4xl mx-auto">
            {/* Back button */}
            <button
              onClick={() => setSelected(null)}
              className="flex items-center gap-2 text-plum-700 hover:text-plum-900 font-medium mb-8 text-sm"
            >
              ← Back to Services
            </button>

            {/* Selected service summary */}
            <div className="bg-white rounded-2xl p-6 shadow-card mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${typeColors[selected.type]} flex items-center justify-center text-2xl flex-shrink-0`}>
                {typeIcons[selected.type]}
              </div>
              <div className="flex-1">
                <h2 className="font-serif text-xl font-semibold text-charcoal">{selected.name}</h2>
                <div className="flex flex-wrap gap-4 mt-2 text-sm text-charcoal/60">
                  <span className="flex items-center gap-1.5"><Clock size={13} /> {selected.duration}</span>
                  <span className="flex items-center gap-1.5"><DollarSign size={13} /> {formatNaira(selected.price)}</span>
                </div>
              </div>
              <span className="tag-gold">Powered by Calendly</span>
            </div>

            {/* Calendly widget */}
            <div className="bg-white rounded-2xl p-4 shadow-card">
              <CalendlyWidget service={selected} />
            </div>
          </div>
        ) : (
          <>
            <h2 className="font-serif text-2xl font-semibold text-charcoal text-center mb-8">
              Choose a Service
            </h2>
            <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {services.map((svc) => (
                <div
                  key={svc.id}
                  className="card-luxury group cursor-pointer"
                  onClick={() => setSelected(svc)}
                >
                  {/* Top accent */}
                  <div className={`h-1.5 bg-gradient-to-r ${typeColors[svc.type]}`} />

                  <div className="p-7">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${typeColors[svc.type]} flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform`}>
                      {typeIcons[svc.type]}
                    </div>

                    <h3 className="font-serif text-xl font-semibold text-charcoal mb-2 group-hover:text-plum-700 transition-colors">
                      {svc.name}
                    </h3>
                    <p className="text-sm text-charcoal/60 leading-relaxed mb-5">{svc.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex gap-4 text-sm text-charcoal/50">
                        <span className="flex items-center gap-1.5"><Clock size={13} />{svc.duration}</span>
                      </div>
                      <span className="font-bold text-plum-700 font-serif">{formatNaira(svc.price)}</span>
                    </div>

                    <button className="mt-5 btn-primary w-full text-sm py-3 flex items-center justify-center gap-2">
                      <Calendar size={15} /> Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* CRM / lead capture section */}
            <div className="mt-16 bg-white rounded-3xl p-8 sm:p-12 max-w-2xl mx-auto shadow-card text-center">
              <div className="w-14 h-14 rounded-full bg-gold-100 flex items-center justify-center mx-auto mb-5">
                <CheckCircle size={24} className="text-gold-500" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                Not Sure Where to Start?
              </h3>
              <p className="text-charcoal/60 text-sm leading-relaxed mb-6">
                Let us match you with the perfect therapist or wellness programme.
                Complete a brief assessment and we'll personalise your journey.
              </p>
              <button className="btn-gold">Start My Assessment</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
