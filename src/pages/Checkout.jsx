import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { HiCheckCircle } from 'react-icons/hi'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/helpers'
import { pageVariants, fadeUp, staggerContainer } from '../utils/animations'

const schema = yup.object({
  firstName: yup.string().required('Required'),
  lastName: yup.string().required('Required'),
  email: yup.string().email('Invalid email').required('Required'),
  address: yup.string().required('Required'),
  city: yup.string().required('Required'),
  state: yup.string().required('Required'),
  zip: yup.string().required('Required').matches(/^\d{5}$/, 'Must be 5 digits'),
  cardNumber: yup.string().required('Required').matches(/^\d{16}$/, '16 digits required'),
  expiry: yup.string().required('Required').matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'MM/YY format'),
  cvv: yup.string().required('Required').matches(/^\d{3,4}$/, '3-4 digits'),
})

function Field({ label, error, ...props }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] tracking-[0.18em] uppercase text-ink-400 font-sans">{label}</label>
      <input
        {...props}
        className={`w-full border px-4 py-3 text-sm font-sans bg-white outline-none transition-all duration-200 ${
          error
            ? 'border-red-300 focus:border-red-400'
            : 'border-warm focus:border-amber focus:shadow-[0_0_0_3px_rgba(196,136,58,0.08)]'
        }`}
      />
      {error && <p className="text-xs text-red-400 font-sans">{error}</p>}
    </div>
  )
}

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [success, setSuccess] = useState(false)
  const TAX = cartTotal * 0.08

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema) })

  const onSubmit = async () => {
    await new Promise(r => setTimeout(r, 1200))
    setSuccess(true)
    clearCart()
    setTimeout(() => navigate('/'), 3500)
  }

  if (cartItems.length === 0 && !success) {
    navigate('/cart')
    return null
  }

  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="pt-28 pb-24 px-6 lg:px-10 max-w-7xl mx-auto"
    >
      <AnimatePresence mode="wait">
        {success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-24 max-w-lg mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
            >
              <HiCheckCircle size={64} className="text-green-400 mx-auto mb-6" />
            </motion.div>
            <h1 className="font-display text-4xl italic text-ink mb-3">Order Placed!</h1>
            <p className="text-ink-400 font-sans text-sm leading-relaxed">
              Thank you for your purchase. You'll receive a confirmation email shortly.
              Redirecting you home…
            </p>
          </motion.div>
        ) : (
          <motion.div key="form" className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="mb-10">
                <p className="text-xs tracking-[0.2em] uppercase text-amber mb-2 font-sans">Final Step</p>
                <h1 className="font-display text-5xl italic text-ink">Checkout</h1>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
                {/* Shipping */}
                <motion.div variants={staggerContainer} initial="hidden" animate="show">
                  <motion.h2 variants={fadeUp} className="font-display text-2xl italic text-ink mb-5">
                    Shipping Info
                  </motion.h2>
                  <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
                    <Field label="First Name" {...register('firstName')} error={errors.firstName?.message} />
                    <Field label="Last Name" {...register('lastName')} error={errors.lastName?.message} />
                    <div className="col-span-2">
                      <Field label="Email" type="email" {...register('email')} error={errors.email?.message} />
                    </div>
                    <div className="col-span-2">
                      <Field label="Street Address" {...register('address')} error={errors.address?.message} />
                    </div>
                    <Field label="City" {...register('city')} error={errors.city?.message} />
                    <Field label="State" {...register('state')} error={errors.state?.message} />
                    <Field label="ZIP Code" {...register('zip')} placeholder="12345" error={errors.zip?.message} />
                  </motion.div>
                </motion.div>

                {/* Payment */}
                <motion.div variants={staggerContainer} initial="hidden" animate="show" transition={{ delay: 0.15 }}>
                  <motion.h2 variants={fadeUp} className="font-display text-2xl italic text-ink mb-5">
                    Payment
                  </motion.h2>
                  <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <Field
                        label="Card Number"
                        placeholder="1234 5678 9012 3456"
                        maxLength={16}
                        {...register('cardNumber')}
                        error={errors.cardNumber?.message}
                      />
                    </div>
                    <Field label="Expiry (MM/YY)" placeholder="09/27" {...register('expiry')} error={errors.expiry?.message} />
                    <Field label="CVV" placeholder="123" maxLength={4} {...register('cvv')} error={errors.cvv?.message} />
                  </motion.div>
                </motion.div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-ink text-cream text-xs tracking-[0.2em] uppercase py-4 font-sans hover:bg-amber transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-cream/30 border-t-cream rounded-full"
                      />
                      Processing…
                    </>
                  ) : (
                    `Place Order — ${formatPrice(cartTotal + TAX)}`
                  )}
                </motion.button>
              </form>
            </div>

            {/* Order Summary */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="bg-cream-100 border border-warm p-6 h-fit sticky top-24"
            >
              <h2 className="font-display text-xl italic text-ink mb-5">Order ({cartItems.length})</h2>

              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                {cartItems.map(item => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-12 h-12 flex-shrink-0 bg-white border border-warm p-1.5 flex items-center justify-center">
                      <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-sans text-ink leading-tight line-clamp-2">{item.title}</p>
                      <p className="text-xs text-ink-400 font-sans mt-0.5">× {item.quantity}</p>
                    </div>
                    <p className="text-sm font-display italic text-ink flex-shrink-0">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-warm pt-4 space-y-2">
                <div className="flex justify-between text-sm font-sans">
                  <span className="text-ink-400">Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-sm font-sans">
                  <span className="text-ink-400">Tax (8%)</span>
                  <span>{formatPrice(TAX)}</span>
                </div>
                <div className="flex justify-between font-sans mt-3 pt-3 border-t border-warm">
                  <span className="font-500 text-ink">Total</span>
                  <span className="font-display italic text-xl text-ink">{formatPrice(cartTotal + TAX)}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.main>
  )
}