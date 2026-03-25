import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiFilter, HiX } from 'react-icons/hi'
import { useProducts, useCategories } from '../hooks/useProducts'
import { useDebounce } from '../hooks/useDebounce'
import ProductCard from '../components/ProductCard'
import Filters from '../components/Filters'
import SearchBar from '../components/SearchBar'
import { ProductGridSkeleton } from '../components/LoadingSkeleton'
import { pageVariants, staggerContainer } from '../utils/animations'
import { sortProducts, filterByPrice } from '../utils/helpers'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initCategory = searchParams.get('category') || 'all'

  const [activeCategory, setActiveCategory] = useState(initCategory)
  const [search, setSearch] = useState('')
  const [priceRange, setPriceRange] = useState('all')
  const [sortBy, setSortBy] = useState('default')
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const debouncedSearch = useDebounce(search, 350)
  const { products, loading, error } = useProducts(activeCategory)
  const { categories } = useCategories()

  useEffect(() => {
    if (activeCategory !== 'all') {
      setSearchParams({ category: activeCategory })
    } else {
      setSearchParams({})
    }
  }, [activeCategory])

  const filtered = useMemo(() => {
    let result = [...products]
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase()
      result = result.filter(
        p =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    }
    result = filterByPrice(result, priceRange)
    result = sortProducts(result, sortBy)
    return result
  }, [products, debouncedSearch, priceRange, sortBy])

  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="pt-28 pb-24 px-6 lg:px-10 max-w-7xl mx-auto"
    >
      {/* Page Header */}
      <div className="mb-10">
        <p className="text-xs tracking-[0.2em] uppercase text-amber mb-2 font-sans">Collection</p>
        <h1 className="font-display text-5xl lg:text-6xl italic text-ink">All Products</h1>
      </div>

      {/* Mobile: Search + Filter Toggle */}
      <div className="lg:hidden mb-6 flex gap-3">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="flex items-center gap-2 border border-warm px-4 py-3 text-xs tracking-widest uppercase text-ink bg-white hover:border-amber transition-colors font-sans"
        >
          <HiFilter size={15} />
          Filters
        </button>
      </div>

      <div className="flex gap-10">
        {/* Sidebar — Desktop */}
        <aside className="hidden lg:block w-52 flex-shrink-0">
          <div className="mb-6">
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <Filters
            categories={categories}
            activeCategory={activeCategory}
            onCategory={setActiveCategory}
            priceRange={priceRange}
            onPriceRange={setPriceRange}
            sortBy={sortBy}
            onSort={setSortBy}
          />
        </aside>

        {/* Mobile Filters Drawer */}
        <AnimatePresence>
          {showMobileFilters && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-50 flex"
            >
              <div
                className="absolute inset-0 bg-ink/30 backdrop-blur-sm"
                onClick={() => setShowMobileFilters(false)}
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                className="relative w-72 bg-white h-full overflow-y-auto p-6 shadow-2xl z-10"
              >
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-display text-xl italic">Filters</h2>
                  <button onClick={() => setShowMobileFilters(false)}>
                    <HiX size={20} className="text-ink-400" />
                  </button>
                </div>
                <Filters
                  categories={categories}
                  activeCategory={activeCategory}
                  onCategory={cat => { setActiveCategory(cat); setShowMobileFilters(false) }}
                  priceRange={priceRange}
                  onPriceRange={setPriceRange}
                  sortBy={sortBy}
                  onSort={setSortBy}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Grid */}
        <div className="flex-1 min-w-0">
          {/* Result count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-ink-400 font-sans">
              {loading ? (
                <span className="inline-block w-24 h-4 skeleton rounded" />
              ) : (
                <>{filtered.length} product{filtered.length !== 1 ? 's' : ''}</>
              )}
            </p>
            {/* Mobile sort */}
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="lg:hidden text-xs border border-warm bg-white px-3 py-2 text-ink outline-none font-sans"
            >
              {[
                { value: 'default', label: 'Sort' },
                { value: 'price-asc', label: 'Price ↑' },
                { value: 'price-desc', label: 'Price ↓' },
                { value: 'rating', label: 'Top Rated' },
              ].map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          {error ? (
            <div className="text-center py-20">
              <p className="text-ink-400 font-sans">{error}</p>
            </div>
          ) : loading ? (
            <ProductGridSkeleton count={8} />
          ) : filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <p className="font-display text-3xl italic text-ink-400 mb-3">No products found</p>
              <p className="text-sm text-ink-400 font-sans">Try adjusting your filters or search term</p>
            </motion.div>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </motion.main>
  )
}