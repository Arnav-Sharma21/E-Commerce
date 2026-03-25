import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineHeart, HiArrowRight } from 'react-icons/hi'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { formatPrice, formatCategory } from '../utils/helpers'
import { pageVariants, staggerContainer, fadeUp } from '../utils/animations'
import { toast } from 'react-toastify'

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()

  const handleMoveToCart = item => {
    addToCart(item)
    removeFromWishlist(item.id)
    toast.success('Moved to bag')
  }

  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="pt-28 pb-24 px-6 lg:px-10 max-w-7xl mx-auto"
    >
      <div className="mb-10">
        <p className="text-xs tracking-[0.2em] uppercase text-amber mb-2 font-sans">Your</p>
        <h1 className="font-display text-5xl lg:text-6xl italic text-ink">Saved Items</h1>
      </div>

      {wishlistItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-24"
        >
          <HiOutlineHeart size={48} className="text-ink-300 mx-auto mb-5" />
          <p className="font-display text-3xl italic text-ink-400 mb-3">Nothing saved yet</p>
          <p className="text-sm text-ink-400 font-sans mb-8">
            Heart products you love to find them here
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-ink text-cream text-xs tracking-[0.2em] uppercase py-4 px-8 font-sans hover:bg-amber transition-colors duration-300 group"
          >
            Explore Products
            <HiArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {wishlistItems.map(item => (
            <motion.div
              key={item.id}
              variants={fadeUp}
              layout
              exit={{ opacity: 0, scale: 0.95 }}
              className="group bg-white border border-warm overflow-hidden"
            >
              <Link to={`/products/${item.id}`} className="block">
                <div className="h-56 bg-cream-100 border-b border-warm p-6 flex items-center justify-center relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>

              <div className="p-4">
                <p className="text-[10px] tracking-[0.18em] uppercase text-amber mb-1.5 font-sans">
                  {formatCategory(item.category)}
                </p>
                <Link to={`/products/${item.id}`}>
                  <h3 className="text-sm text-ink font-sans font-500 line-clamp-2 leading-snug mb-2 hover:text-amber transition-colors">
                    {item.title}
                  </h3>
                </Link>
                <p className="font-display italic text-lg text-ink mb-4">{formatPrice(item.price)}</p>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleMoveToCart(item)}
                    className="flex-1 text-xs tracking-[0.15em] uppercase py-2.5 bg-ink text-cream font-sans hover:bg-amber transition-colors duration-300"
                  >
                    Add to Bag
                  </button>
                  <button
                    onClick={() => {
                      removeFromWishlist(item.id)
                      toast.success('Removed from saved')
                    }}
                    className="w-10 border border-warm text-ink-400 hover:text-red-400 hover:border-red-200 transition-colors flex items-center justify-center"
                    aria-label="Remove"
                  >
                    ×
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.main>
  )
}