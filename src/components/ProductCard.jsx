import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiOutlineHeart, HiHeart, HiOutlineShoppingBag } from 'react-icons/hi'
import { toast } from 'react-toastify'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { formatPrice, formatCategory } from '../utils/helpers'
import { fadeUp } from '../utils/animations'
import StarRating from './StarRating'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const wished = isInWishlist(product.id)

  const handleAddToCart = e => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
    toast.success(`Added to bag`)
  }

  const handleWishlist = e => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product)
    toast.success(wished ? 'Removed from saved' : 'Saved to wishlist')
  }

  return (
    <motion.div variants={fadeUp} className="group">
      <Link to={`/products/${product.id}`} className="block">
        <div className="bg-white border border-warm overflow-hidden relative">
          {/* Image */}
          <div className="relative h-64 overflow-hidden bg-cream-100 flex items-center justify-center p-6">
            <motion.img
              src={product.image}
              alt={product.title}
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />

            {/* Wishlist Button */}
            <motion.button
              onClick={handleWishlist}
              initial={{ opacity: 0, y: -8 }}
              whileHover={{ scale: 1.1 }}
              className="absolute top-3 right-3 w-8 h-8 bg-white border border-warm rounded-full flex items-center justify-center text-ink-400 hover:text-amber transition-all duration-200 opacity-0 group-hover:opacity-100"
              aria-label="Wishlist"
            >
              {wished ? (
                <HiHeart size={15} className="text-amber" />
              ) : (
                <HiOutlineHeart size={15} />
              )}
            </motion.button>

            {/* Add to Cart Overlay */}
            <motion.button
              onClick={handleAddToCart}
              initial={{ y: 20, opacity: 0 }}
              className="absolute bottom-0 left-0 right-0 bg-ink text-cream text-xs tracking-[0.15em] uppercase py-3 font-sans translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2 hover:bg-amber"
            >
              <HiOutlineShoppingBag size={14} />
              Add to Bag
            </motion.button>
          </div>

          {/* Info */}
          <div className="p-4 border-t border-warm">
            <p className="text-[10px] tracking-[0.18em] uppercase text-amber mb-1.5 font-sans">
              {formatCategory(product.category)}
            </p>
            <h3 className="text-sm text-ink font-sans font-500 line-clamp-2 leading-snug mb-2">
              {product.title}
            </h3>
            <div className="flex items-center justify-between mt-3">
              <span className="font-display text-lg text-ink italic">
                {formatPrice(product.price)}
              </span>
              <StarRating rate={product.rating.rate} count={product.rating.count} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}