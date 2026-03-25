import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineShoppingBag, HiOutlineHeart, HiMenu, HiX } from 'react-icons/hi'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { cartCount } = useCart()
  const { wishlistCount } = useWishlist()
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-warm shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="font-display text-2xl italic text-ink tracking-[0.15em] hover:text-amber transition-colors duration-300"
        >
          Maison
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {[
            { to: '/products', label: 'Shop' },
            { to: '/wishlist', label: 'Saved' },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative text-xs tracking-[0.2em] uppercase font-sans font-500 transition-colors duration-200 group ${
                  isActive ? 'text-amber' : 'text-ink-400 hover:text-ink'
                }`
              }
            >
              {label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-amber transition-all duration-300 group-hover:w-full" />
            </NavLink>
          ))}
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          <Link
            to="/wishlist"
            className="relative p-1 text-ink-400 hover:text-amber transition-colors duration-200"
            aria-label="Wishlist"
          >
            <HiOutlineHeart size={21} />
            <AnimatePresence>
              {wishlistCount > 0 && (
                <motion.span
                  key="w-badge"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-amber text-white text-[10px] rounded-full flex items-center justify-center font-sans font-600"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          <Link
            to="/cart"
            className="relative p-1 text-ink-400 hover:text-amber transition-colors duration-200"
            aria-label="Cart"
          >
            <HiOutlineShoppingBag size={21} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key="c-badge"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-amber text-white text-[10px] rounded-full flex items-center justify-center font-sans font-600"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Hamburger */}
          <button
            className="md:hidden p-1 text-ink hover:text-amber transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {mobileOpen ? <HiX size={22} /> : <HiMenu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="md:hidden overflow-hidden bg-white border-t border-warm"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {[
                { to: '/', label: 'Home' },
                { to: '/products', label: 'Shop' },
                { to: '/wishlist', label: 'Saved Items' },
                { to: '/cart', label: 'Shopping Bag' },
              ].map(({ to, label }, i) => (
                <motion.div
                  key={to}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={to}
                    className="font-display text-2xl italic text-ink hover:text-amber transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}