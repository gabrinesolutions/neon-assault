import { useState } from 'react'
import { Mail, Phone, MapPin, Instagram, Twitter, Facebook, Youtube, Send } from 'lucide-react'

const socials = [
  { icon: Instagram, label: 'Instagram', handle: '@hermindandbodybuild', href: '#' },
  { icon: Twitter, label: 'Twitter / X', handle: '@HerMindBodyBuild', href: '#' },
  { icon: Facebook, label: 'Facebook', handle: 'HerMind & BodyBuild', href: '#' },
  { icon: Youtube, label: 'YouTube', handle: 'HerMind & BodyBuild', href: '#' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production: send to your backend / CRM
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="tag-plum">Get In Touch</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-charcoal mt-4 mb-4">
            We'd Love to{' '}
            <span className="italic text-plum-700">Hear from You</span>
          </h2>
          <div className="gold-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact info */}
          <div>
            <p className="text-charcoal/65 leading-relaxed mb-8">
              Whether you have a question, need guidance on choosing a service,
              or simply want to say hello — our team is here for you, always.
            </p>

            <div className="space-y-5 mb-10">
              {[
                { icon: Mail, label: 'Email', value: 'hello@hermindandbodybuild.com', href: 'mailto:hello@hermindandbodybuild.com' },
                { icon: Phone, label: 'Phone / WhatsApp', value: '+234 800 HER MIND', href: 'tel:+2348004376463' },
                { icon: MapPin, label: 'Location', value: 'Victoria Island, Lagos, Nigeria', href: '#' },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full bg-plum-50 group-hover:bg-plum-100 flex items-center justify-center flex-shrink-0 transition-colors">
                    <Icon size={16} className="text-plum-700" />
                  </div>
                  <div>
                    <p className="text-xs text-charcoal/40 uppercase tracking-wide">{label}</p>
                    <p className="text-sm font-medium text-charcoal group-hover:text-plum-700 transition-colors">{value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social links */}
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-charcoal/40 mb-4">Follow Us</p>
              <div className="space-y-3">
                {socials.map(({ icon: Icon, label, handle, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-full border border-plum-100 group-hover:border-plum-300 group-hover:bg-plum-50 flex items-center justify-center transition-colors">
                      <Icon size={15} className="text-plum-500" />
                    </div>
                    <div>
                      <span className="text-xs text-charcoal/40">{label}</span>
                      <p className="text-sm font-medium text-charcoal group-hover:text-plum-700 transition-colors">{handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="bg-cream rounded-2xl p-8">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-gold-100 flex items-center justify-center mb-4">
                  <span className="text-2xl">✨</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-plum-700 mb-2">Thank You!</h3>
                <p className="text-charcoal/60 text-sm">
                  Your message has been received. Our team will be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">Send a Message</h3>

                {['name', 'email'].map((field) => (
                  <div key={field}>
                    <label className="block text-xs font-medium text-charcoal/60 uppercase tracking-wide mb-2">
                      {field === 'name' ? 'Full Name' : 'Email Address'}
                    </label>
                    <input
                      type={field === 'email' ? 'email' : 'text'}
                      required
                      value={form[field as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-plum-100 bg-white focus:outline-none focus:ring-2 focus:ring-plum-300 text-sm text-charcoal placeholder-charcoal/30 transition"
                      placeholder={field === 'name' ? 'Your name' : 'your@email.com'}
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-xs font-medium text-charcoal/60 uppercase tracking-wide mb-2">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-plum-100 bg-white focus:outline-none focus:ring-2 focus:ring-plum-300 text-sm text-charcoal placeholder-charcoal/30 transition resize-none"
                    placeholder="How can we help you?"
                  />
                </div>

                <button type="submit" className="btn-primary w-full gap-2">
                  <Send size={16} /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
