import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi'
import { getAllProducts } from '../services/api'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import ProductCard from '../components/ProductCard'
import { ProductGridSkeleton } from '../components/LoadingSkeleton'
import { pageVariants, staggerContainer, fadeUp, scaleIn } from '../utils/animations'
import { formatCategory } from '../utils/helpers'
import { toast } from 'react-toastify'


const CATEGORIES = [
  {
    slug: 'electronics',
    label: 'Electronics',
    color: 'bg-slate-900',
    text: 'text-cream',
    description: 'Gadgets & gear',
    count: '120+ items',
    accent: 'bg-blue-500',
    tags: ['Phones', 'Laptops', 'Audio'],
  },
  {
    slug: "men's clothing",
    label: "Men's",
    color: 'bg-stone-200',
    text: 'text-ink',
    description: 'Refined essentials',
    count: '80+ items',
    accent: 'bg-stone-500',
    tags: ['Casual', 'Formal', 'Sport'],
  },
  {
    slug: "women's clothing",
    label: "Women's",
    color: 'bg-amber-50',
    text: 'text-ink',
    description: 'Effortless style',
    count: '95+ items',
    accent: 'bg-amber-400',
    tags: ['Dresses', 'Tops', 'Outerwear'],
  },
  {
    slug: 'jewelery',
    label: 'Jewelry',
    color: 'bg-stone-800',
    text: 'text-cream',
    description: 'Timeless pieces',
    count: '40+ items',
    accent: 'bg-yellow-400',
    tags: ['Rings', 'Necklaces', 'Bracelets'],
  },
]


export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)


  useEffect(() => {
    getAllProducts()
      .then(data => {
        const shuffled = [...data].sort(() => 0.5 - Math.random())
        setFeatured(shuffled.slice(0, 4))
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])


  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="pt-16"
    >
      {/* ── HERO ── */}
      <section className="min-h-[88vh] flex flex-col justify-center items-center px-6 lg:px-10 max-w-7xl mx-auto relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.04 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 70% 40%, #C4883A 0%, transparent 60%)',
          }}
        />

        <div className="relative z-10 max-w-4xl text-center w-full">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.1 }}
            className="text-xs tracking-[0.3em] uppercase text-amber mb-6 font-sans"
          >
            New Collection 2025
          </motion.p>

          <div className="overflow-hidden mb-2">
            <motion.h1
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
              className="font-display text-[clamp(3.5rem,10vw,8rem)] italic text-ink leading-[0.9] tracking-tight"
            >
              Curated
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-8">
            <motion.h1
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.25 }}
              className="font-display text-[clamp(2rem,7vw,7rem)] text-ink leading-[1.0] tracking-tight"
            >
              Elegance<span className="text-amber">.</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-ink-400 text-lg font-display italic max-w-md leading-relaxed mb-10 mx-auto"
          >
            Discover pieces that tell your story — from everyday essentials to statement finds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="flex items-center justify-center gap-5"
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-3 bg-ink text-cream text-xs tracking-[0.2em] uppercase py-4 px-8 font-sans hover:bg-amber transition-all duration-300 group"
            >
              Shop Collection
              <HiArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/products"
              className="text-xs tracking-[0.2em] uppercase text-ink-400 hover:text-ink transition-colors duration-200 font-sans underline underline-offset-4"
            >
              Explore All
            </Link>
          </motion.div>
        </div>

        {/* Scroll hint — centered */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-10 flex flex-col items-center gap-2"
        >
          <p className="text-[10px] tracking-[0.25em] uppercase text-ink-300 font-sans">
            Scroll
          </p>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="w-px h-10 bg-ink-300"
          />
        </motion.div>
      </section>


      {/* ── CATEGORIES ── */}
      <section className="px-6 lg:px-10 max-w-7xl mx-auto py-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-10"
        >
          <motion.p variants={fadeUp} className="text-xs tracking-[0.2em] uppercase text-amber mb-2 font-sans">
            Browse
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-4xl lg:text-5xl italic text-ink">
            Shop by Category
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.slug}
              variants={scaleIn}
              whileHover="hover"
              initial="rest"
              animate="rest"
            >
              <Link
                to={`/products?category=${cat.slug}`}
                className={`${cat.color} ${cat.text} h-64 lg:h-72 flex flex-col justify-between p-6 group overflow-hidden relative block`}
              >
                {/* Animated background accent on hover */}
                <motion.div
                  variants={{
                    rest: { scaleX: 0, originX: 0 },
                    hover: { scaleX: 1, originX: 0 },
                  }}
                  transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                  className={`absolute bottom-0 left-0 right-0 h-1 ${cat.accent}`}
                />

                {/* Top: index number */}
                <div className="flex items-start justify-between">
                  <span className="font-display text-5xl font-bold opacity-10 leading-none">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <motion.div
                    variants={{
                      rest: { opacity: 0, x: 6 },
                      hover: { opacity: 1, x: 0 },
                    }}
                    transition={{ duration: 0.25 }}
                  >
                    <HiArrowRight size={18} />
                  </motion.div>
                </div>

                {/* Middle: tags */}
                <div className="flex flex-wrap gap-1.5">
                  {cat.tags.map(tag => (
                    <span
                      key={tag}
                      className={`text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full border ${
                        cat.text === 'text-cream'
                          ? 'border-white/20 text-white/50'
                          : 'border-ink/15 text-ink/40'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bottom: label + count + description */}
                <div>
                  <p className={`text-[10px] tracking-[0.2em] uppercase mb-1 font-sans ${
                    cat.text === 'text-cream' ? 'text-white/40' : 'text-ink/40'
                  }`}>
                    {cat.count}
                  </p>
                  <span className="font-display text-2xl italic relative z-10 block leading-tight">
                    {cat.label}
                  </span>
                  <p className={`text-xs mt-1 font-sans ${
                    cat.text === 'text-cream' ? 'text-white/50' : 'text-ink/50'
                  }`}>
                    {cat.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>


      {/* ── FEATURED PRODUCTS ── */}
      <section className="px-6 lg:px-10 max-w-7xl mx-auto py-10 pb-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <motion.p variants={fadeUp} className="text-xs tracking-[0.2em] uppercase text-amber mb-2 font-sans">
              Hand-Picked
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-display text-4xl lg:text-5xl italic text-ink">
              Editorial Picks
            </motion.h2>
          </div>
          <motion.div variants={fadeUp}>
            <Link
              to="/products"
              className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-ink-400 hover:text-amber transition-colors duration-200 font-sans group"
            >
              View All
              <HiArrowRight
                size={13}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </motion.div>

        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        )}
      </section>


      {/* ── BANNER ── */}
      <section className="bg-ink text-cream py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.3em] uppercase text-amber mb-4 font-sans"
          >
            Limited Time
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl lg:text-6xl italic text-cream mb-6 leading-tight"
          >
            Free shipping on orders<br />over $100
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-3 border border-cream/30 text-cream text-xs tracking-[0.2em] uppercase py-4 px-8 font-sans hover:bg-cream hover:text-ink transition-all duration-300 group"
            >
              Discover Collection
              <HiArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.main>
  )
}
