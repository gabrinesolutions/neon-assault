import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Instagram, Twitter, Facebook, Youtube } from 'lucide-react'

const footerLinks = {
  Platform: [
    { label: 'About Us', to: '/#about' },
    { label: 'Our Services', to: '/#services' },
    { label: 'Membership Plans', to: '/membership' },
    { label: 'Wellness Hub', to: '/content' },
    { label: 'Blog', to: '/content' },
  ],
  Shop: [
    { label: 'Lingerie Collection', to: '/shop/lingerie' },
    { label: 'Perfumes', to: '/shop/perfume' },
    { label: 'Gift Sets', to: '/shop/perfume' },
    { label: 'New Arrivals', to: '/shop' },
    { label: 'Sale', to: '/shop' },
  ],
  Support: [
    { label: 'Book a Session', to: '/appointments' },
    { label: 'FAQs', to: '/' },
    { label: 'Shipping & Returns', to: '/' },
    { label: 'Privacy Policy', to: '/' },
    { label: 'Terms of Service', to: '/' },
  ],
}

const socials = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/hermindandbodybuild' },
  { icon: Twitter, label: 'Twitter / X', href: 'https://twitter.com/hermindandbodybuild' },
  { icon: Facebook, label: 'Facebook', href: 'https://facebook.com/hermindandbodybuild' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com/@hermindandbodybuild' },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      {/* Top section */}
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-5">
              <h2 className="font-serif text-2xl font-bold text-white">HerMind</h2>
              <p className="text-xs tracking-[0.3em] uppercase text-gold-400">& BodyBuild</p>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              A sanctuary for the modern woman — where emotional wellness, marriage support,
              and luxury lifestyle converge. Because you deserve to feel whole, beautiful, and powerful.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3 mt-6">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-gold-400 hover:text-gold-400 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-xs font-bold tracking-widest uppercase text-gold-400 mb-4">{category}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact strip */}
        <div className="mt-14 pt-10 border-t border-white/10 grid sm:grid-cols-3 gap-6">
          {[
            { icon: Mail, label: 'hello@hermindandbodybuild.com', href: 'mailto:hello@hermindandbodybuild.com' },
            { icon: Phone, label: '+234 800 HER MIND', href: 'tel:+2348004376463' },
            { icon: MapPin, label: 'Victoria Island, Lagos, Nigeria', href: '#' },
          ].map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-3 text-white/60 hover:text-gold-400 transition-colors group"
            >
              <div className="w-9 h-9 rounded-full bg-white/5 group-hover:bg-gold-400/10 flex items-center justify-center transition-colors flex-shrink-0">
                <Icon size={16} className="text-gold-400" />
              </div>
              <span className="text-sm">{label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="section-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} HerMind &amp; BodyBuild. All rights reserved.
          </p>
          <p className="text-xs text-white/40 flex items-center gap-1">
            Made with <span className="text-gold-400">♥</span> for women who dare to thrive.
          </p>
        </div>
      </div>
    </footer>
  )
}
