import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineShoppingBag, HiArrowRight } from 'react-icons/hi'
import { useCart } from '../context/CartContext'
import CartItem from '../components/CartItem'
import { formatPrice } from '../utils/helpers'
import { pageVariants, staggerContainer, fadeUp } from '../utils/animations'

const TAX_RATE = 0.08

export default function Cart() {
  const { cartItems, cartTotal, clearCart } = useCart()
  const tax = cartTotal * TAX_RATE
  const total = cartTotal + tax

  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="pt-28 pb-24 px-6 lg:px-10 max-w-7xl mx-auto"
    >
      {/* Header */}
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-amber mb-2 font-sans">Your</p>
          <h1 className="font-display text-5xl lg:text-6xl italic text-ink">Shopping Bag</h1>
        </div>
        {cartItems.length > 0 && (
          <button
            onClick={clearCart}
            className="text-xs tracking-[0.15em] uppercase text-ink-400 hover:text-red-400 transition-colors font-sans underline underline-offset-4"
          >
            Clear All
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-24"
        >
          <HiOutlineShoppingBag size={48} className="text-ink-300 mx-auto mb-5" />
          <p className="font-display text-3xl italic text-ink-400 mb-3">Your bag is empty</p>
          <p className="text-sm text-ink-400 font-sans mb-8">Start exploring our collection</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-ink text-cream text-xs tracking-[0.2em] uppercase py-4 px-8 font-sans hover:bg-amber transition-colors duration-300 group"
          >
            Shop Now
            <HiArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items List */}
          <div className="lg:col-span-2">
            <AnimatePresence>
              {cartItems.map(item => (
                <CartItem key={item.id} item={item} />
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="bg-cream-100 border border-warm p-6 h-fit sticky top-24"
          >
            <h2 className="font-display text-2xl italic text-ink mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm font-sans">
                <span className="text-ink-400">Subtotal</span>
                <span className="text-ink">{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-sm font-sans">
                <span className="text-ink-400">Shipping</span>
                <span className="text-green-600">{cartTotal >= 100 ? 'Free' : formatPrice(9.99)}</span>
              </div>
              <div className="flex justify-between text-sm font-sans">
                <span className="text-ink-400">Tax (8%)</span>
                <span className="text-ink">{formatPrice(tax)}</span>
              </div>
            </div>

            <div className="border-t border-warm pt-4 mb-6 flex justify-between">
              <span className="font-sans text-ink font-500">Total</span>
              <span className="font-display italic text-2xl text-ink">{formatPrice(total)}</span>
            </div>

            <Link
              to="/checkout"
              className="block w-full text-center bg-ink text-cream text-xs tracking-[0.2em] uppercase py-4 font-sans hover:bg-amber transition-all duration-300"
            >
              Proceed to Checkout
            </Link>

            <Link
              to="/products"
              className="block w-full text-center border border-warm text-xs tracking-[0.15em] uppercase py-3 font-sans text-ink-400 hover:border-amber hover:text-amber transition-colors duration-200 mt-3"
            >
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      )}
    </motion.main>
  )
}