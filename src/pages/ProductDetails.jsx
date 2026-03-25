import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import { HiOutlineHeart, HiHeart, HiArrowLeft, HiOutlineShoppingBag, HiMinus, HiPlus } from 'react-icons/hi'
import { toast } from 'react-toastify'
import { getProductById, getAllProducts } from '../services/api'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { formatPrice, formatCategory } from '../utils/helpers'
import StarRating from '../components/StarRating'
import ProductCard from '../components/ProductCard'
import { pageVariants, staggerContainer, fadeUp } from '../utils/animations'

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [addedAnimation, setAddedAnimation] = useState(false)

  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()

  const wished = product ? isInWishlist(product.id) : false

  useEffect(() => {
    setLoading(true)
    setQuantity(1)
    getProductById(id)
      .then(async data => {
        setProduct(data)
        const all = await getAllProducts()
        setRelated(
          all
            .filter(p => p.category === data.category && p.id !== data.id)
            .slice(0, 4)
        )
      })
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false))
  }, [id])

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product)
    toast.success(`${quantity > 1 ? `${quantity}x ` : ''}Added to bag`)
    setAddedAnimation(true)
    setTimeout(() => setAddedAnimation(false), 800)
  }

  const handleWishlist = () => {
    toggleWishlist(product)
    toast.success(wished ? 'Removed from saved' : 'Saved to wishlist')
  }

  if (loading) {
    return (
      <div className="pt-28 pb-24 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="h-96 skeleton rounded" />
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className={`h-5 skeleton rounded ${i === 0 ? 'w-24' : i === 1 ? 'w-full' : 'w-3/4'}`} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!product) return null

  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="pt-24 pb-24"
    >
      <div className="px-6 lg:px-10 max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-ink-400 hover:text-amber transition-colors duration-200 font-sans mb-10 group"
        >
          <HiArrowLeft
            size={14}
            className="transition-transform duration-200 group-hover:-translate-x-1"
          />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image Gallery */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="relative"
          >
            <div className="bg-cream-100 border border-warm p-10 flex items-center justify-center h-96 lg:h-[520px]">
              <motion.img
                key={product.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                src={product.image}
                alt={product.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="absolute top-4 left-4 bg-white border border-warm px-3 py-1">
              <span className="text-[10px] tracking-[0.2em] uppercase text-amber font-sans">
                {formatCategory(product.category)}
              </span>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="flex flex-col justify-center"
          >
            <motion.h1
              variants={fadeUp}
              className="font-display text-3xl lg:text-4xl text-ink leading-snug mb-4"
            >
              {product.title}
            </motion.h1>

            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
              <StarRating rate={product.rating.rate} count={product.rating.count} showCount />
              <span className="text-xs text-ink-400 font-sans">{product.rating.count} reviews</span>
            </motion.div>

            <motion.div variants={fadeUp} className="mb-6">
              <span className="font-display italic text-4xl text-ink">
                {formatPrice(product.price)}
              </span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="text-sm text-ink-400 leading-relaxed mb-8 font-sans"
            >
              {product.description}
            </motion.p>

            {/* Quantity */}
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-6">
              <span className="text-xs tracking-[0.15em] uppercase text-ink-400 font-sans">Qty</span>
              <div className="flex items-center gap-3 border border-warm">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-ink-400 hover:text-amber transition-colors border-r border-warm"
                >
                  <HiMinus size={13} />
                </button>
                <span className="w-10 text-center text-sm font-sans">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-ink-400 hover:text-amber transition-colors border-l border-warm"
                >
                  <HiPlus size={13} />
                </button>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} className="flex gap-3">
              <motion.button
                onClick={handleAddToCart}
                whileTap={{ scale: 0.97 }}
                animate={addedAnimation ? { scale: [1, 1.04, 1] } : {}}
                transition={{ duration: 0.3 }}
                className="flex-1 flex items-center justify-center gap-2 bg-ink text-cream text-xs tracking-[0.2em] uppercase py-4 font-sans hover:bg-amber transition-all duration-300"
              >
                <HiOutlineShoppingBag size={15} />
                Add to Bag
              </motion.button>

              <motion.button
                onClick={handleWishlist}
                whileTap={{ scale: 0.95 }}
                className={`w-14 border flex items-center justify-center transition-all duration-200 ${
                  wished
                    ? 'border-amber bg-amber-50 text-amber'
                    : 'border-warm text-ink-400 hover:border-amber hover:text-amber'
                }`}
                aria-label="Save to wishlist"
              >
                {wished ? <HiHeart size={18} /> : <HiOutlineHeart size={18} />}
              </motion.button>
            </motion.div>

            {/* Extra Info */}
            <motion.div
              variants={fadeUp}
              className="mt-8 pt-8 border-t border-warm grid grid-cols-2 gap-4"
            >
              {[
                { label: 'Category', value: formatCategory(product.category) },
                { label: 'Rating', value: `${product.rating.rate} / 5` },
                { label: 'Reviews', value: product.rating.count },
                { label: 'Shipping', value: 'Free over $100' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[10px] tracking-[0.18em] uppercase text-ink-300 mb-1 font-sans">{label}</p>
                  <p className="text-sm text-ink font-sans">{value}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-24">
            <div className="mb-8">
              <p className="text-xs tracking-[0.2em] uppercase text-amber mb-2 font-sans">You May Also Like</p>
              <h2 className="font-display text-3xl lg:text-4xl italic text-ink">Related Products</h2>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </motion.div>
          </section>
        )}
      </div>
    </motion.main>
  )
}