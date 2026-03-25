import axios from 'axios'

const BASE = 'https://fakestoreapi.com'

const api = axios.create({ baseURL: BASE, timeout: 10000 })

export const getAllProducts = () => api.get('/products').then(r => r.data)
export const getProductById = id => api.get(`/products/${id}`).then(r => r.data)
export const getCategories = () => api.get('/products/categories').then(r => r.data)
export const getProductsByCategory = cat =>
  api.get(`/products/category/${cat}`).then(r => r.data)