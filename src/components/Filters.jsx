import { motion } from 'framer-motion'
import { formatCategory } from '../utils/helpers'
import { fadeUp } from '../utils/animations'

const PRICE_RANGES = [
  { value: 'all', label: 'Any Price' },
  { value: '0-50', label: 'Under $50' },
  { value: '50-100', label: '$50 – $100' },
  { value: '100-300', label: '$100 – $300' },
  { value: '300+', label: '$300+' },
]

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name', label: 'Name A–Z' },
]

export default function Filters({
  categories,
  activeCategory,
  onCategory,
  priceRange,
  onPriceRange,
  sortBy,
  onSort,
}) {
  return (
    <motion.aside
      variants={fadeUp}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      {/* Categories */}
      <div>
        <h3 className="text-xs tracking-[0.2em] uppercase text-ink-400 mb-4">Category</h3>
        <ul className="space-y-1">
          {categories.map(cat => (
            <li key={cat}>
              <button
                onClick={() => onCategory(cat)}
                className={`w-full text-left px-3 py-2 text-sm transition-all duration-200 rounded-sm font-sans ${
                  activeCategory === cat
                    ? 'bg-amber-50 text-amber font-500 border-l-2 border-amber pl-4'
                    : 'text-ink-400 hover:text-ink hover:bg-cream-100'
                }`}
              >
                {formatCategory(cat)}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-xs tracking-[0.2em] uppercase text-ink-400 mb-4">Price</h3>
        <ul className="space-y-1">
          {PRICE_RANGES.map(({ value, label }) => (
            <li key={value}>
              <button
                onClick={() => onPriceRange(value)}
                className={`w-full text-left px-3 py-2 text-sm transition-all duration-200 rounded-sm font-sans ${
                  priceRange === value
                    ? 'bg-amber-50 text-amber font-500 border-l-2 border-amber pl-4'
                    : 'text-ink-400 hover:text-ink hover:bg-cream-100'
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Sort */}
      <div>
        <h3 className="text-xs tracking-[0.2em] uppercase text-ink-400 mb-4">Sort By</h3>
        <select
          value={sortBy}
          onChange={e => onSort(e.target.value)}
          className="w-full text-sm border border-warm bg-white px-3 py-2.5 text-ink outline-none focus:border-amber transition-colors duration-200 rounded-sm font-sans cursor-pointer"
        >
          {SORT_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </motion.aside>
  )
}