import { motion } from 'framer-motion'
import { HiMinus, HiPlus, HiTrash } from 'react-icons/hi'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/helpers'

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20, height: 0 }}
      transition={{ duration: 0.3 }}
      className="flex gap-5 py-5 border-b border-warm"
    >
      {/* Image */}
      <div className="w-20 h-20 flex-shrink-0 bg-cream-100 border border-warm p-2 flex items-center justify-center">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-sans text-ink font-500 line-clamp-2 leading-snug mb-1">
          {item.title}
        </p>
        <p className="font-display italic text-amber text-base">
          {formatPrice(item.price)}
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-3 mt-3">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="w-7 h-7 border border-warm flex items-center justify-center text-ink-400 hover:border-amber hover:text-amber transition-colors"
          >
            <HiMinus size={12} />
          </button>
          <span className="text-sm font-sans text-ink w-5 text-center">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="w-7 h-7 border border-warm flex items-center justify-center text-ink-400 hover:border-amber hover:text-amber transition-colors"
          >
            <HiPlus size={12} />
          </button>
        </div>
      </div>

      {/* Total + Remove */}
      <div className="flex flex-col items-end justify-between flex-shrink-0">
        <p className="font-display italic text-ink text-lg">
          {formatPrice(item.price * item.quantity)}
        </p>
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-ink-300 hover:text-red-400 transition-colors p-1"
          aria-label="Remove"
        >
          <HiTrash size={15} />
        </button>
      </div>
    </motion.div>
  )
}