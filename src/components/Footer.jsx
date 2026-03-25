import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiInstagram, FiTwitter, FiGithub } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/70 mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <Link to="/" className="font-display text-3xl italic text-cream tracking-widest block mb-3">
            Maison
          </Link>
          <p className="text-sm leading-relaxed text-cream/50 max-w-xs">
            Curated pieces for the discerning eye. Quality without compromise.
          </p>
        </div>

        {/* Nav Links */}
        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase text-cream/30 mb-5">Navigate</h4>
          <ul className="space-y-3">
            {[
              { to: '/', label: 'Home' },
              { to: '/products', label: 'Shop' },
              { to: '/wishlist', label: 'Saved Items' },
              { to: '/cart', label: 'Shopping Bag' },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-sm text-cream/50 hover:text-cream transition-colors duration-200"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-xs tracking-[0.2em] uppercase text-cream/30 mb-5">Follow</h4>
          <div className="flex gap-4">
            {[
              { icon: FiInstagram, href: '#' },
              { icon: FiTwitter, href: '#' },
              { icon: FiGithub, href: '#' },
            ].map(({ icon: Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                whileHover={{ y: -3 }}
                className="w-9 h-9 border border-cream/10 rounded flex items-center justify-center text-cream/40 hover:text-cream hover:border-cream/30 transition-colors"
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-cream/5 px-6 lg:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-xs text-cream/25">
          © {new Date().getFullYear()} Maison. All rights reserved.
        </p>
        <p className="text-xs text-cream/20">Powered by FakeStore API</p>
      </div>
    </footer>
  )
}