import { useState, useEffect } from 'react'
import { getAllProducts, getProductsByCategory, getCategories } from '../services/api'

export function useProducts(category = 'all') {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    const fetcher = category === 'all'
      ? getAllProducts()
      : getProductsByCategory(category)

    fetcher
      .then(setProducts)
      .catch(() => setError('Failed to load products. Please try again.'))
      .finally(() => setLoading(false))
  }, [category])

  return { products, loading, error }
}

export function useCategories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getCategories()
      .then(data => setCategories(['all', ...data]))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return { categories, loading }
}