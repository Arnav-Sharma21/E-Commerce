export const formatPrice = price =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

export const formatCategory = cat =>
  cat === 'all'
    ? 'All Products'
    : cat
        .split("'")
        .join('')
        .split(' ')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')

export const renderStars = (rate) => {
  const full = Math.floor(rate)
  const half = rate % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return { full, half, empty }
}

export const sortProducts = (products, sortBy) => {
  const sorted = [...products]
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'rating':
      return sorted.sort((a, b) => b.rating.rate - a.rating.rate)
    case 'name':
      return sorted.sort((a, b) => a.title.localeCompare(b.title))
    default:
      return sorted
  }
}

export const filterByPrice = (products, priceRange) => {
  const ranges = {
    'all': [0, Infinity],
    '0-50': [0, 50],
    '50-100': [50, 100],
    '100-300': [100, 300],
    '300+': [300, Infinity],
  }
  const [min, max] = ranges[priceRange] || [0, Infinity]
  return products.filter(p => p.price >= min && p.price <= max)
}