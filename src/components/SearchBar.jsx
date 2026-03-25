import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiSearch, HiX } from 'react-icons/hi'

export default function SearchBar({ value, onChange }) {
  const [focused, setFocused] = useState(false)

  return (
    <motion.div
      animate={{ width: focused ? '100%' : '100%' }}
      className="relative"
    >
      <div
        className={`flex items-center gap-3 border transition-all duration-300 px-4 py-3 bg-white ${
          focused
            ? 'border-amber shadow-[0_0_0_3px_rgba(196,136,58,0.08)]'
            : 'border-warm'
        }`}
      >
        <HiSearch
          size={16}
          className={`flex-shrink-0 transition-colors duration-200 ${
            focused ? 'text-amber' : 'text-ink-300'
          }`}
        />
        <input
          type="text"
          placeholder="Search products…"
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="flex-1 text-sm bg-transparent outline-none text-ink placeholder:text-ink-300 font-sans"
        />
        <AnimatePresence>
          {value && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => onChange('')}
              className="text-ink-300 hover:text-ink transition-colors"
            >
              <HiX size={14} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}