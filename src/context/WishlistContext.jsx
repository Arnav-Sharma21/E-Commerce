import { createContext, useContext, useState, useEffect } from 'react'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('maison_wishlist')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('maison_wishlist', JSON.stringify(wishlistItems))
  }, [wishlistItems])

  const addToWishlist = product => {
    setWishlistItems(prev =>
      prev.find(i => i.id === product.id) ? prev : [...prev, product]
    )
  }

  const removeFromWishlist = id => {
    setWishlistItems(prev => prev.filter(i => i.id !== id))
  }

  const toggleWishlist = product => {
    if (wishlistItems.find(i => i.id === product.id)) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  const isInWishlist = id => wishlistItems.some(i => i.id === id)
  const wishlistCount = wishlistItems.length

  return (
    <WishlistContext.Provider
      value={{ wishlistItems, addToWishlist, removeFromWishlist, toggleWishlist, isInWishlist, wishlistCount }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}