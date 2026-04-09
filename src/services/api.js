import axios from 'axios'

const API_URL = 'https://dummyjson.com'

const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' }
})

// Get all products (DummyJSON returns { products: [], total, ... })
export const getProducts = async () => {
  try {
    const response = await api.get('/products?limit=100') // get up to 100 products
    // Extract the products array and map thumbnail → image
    const rawProducts = response.data.products || []
    const mappedProducts = rawProducts.map(p => ({
      id: p.id,
      title: p.title,
      price: p.price,
      description: p.description,
      category: p.category,
      image: p.thumbnail,   // DummyJSON uses thumbnail; your components expect 'image'
    }))
    return mappedProducts
  } catch (error) {
    console.error('Error fetching products:', error)
    return [] // fallback to empty array
  }
}

// Get single product by ID
export const getProductById = async (id) => {
  try {
    const response = await api.get(`/products/${id}`)
    const p = response.data
    return {
      id: p.id,
      title: p.title,
      price: p.price,
      description: p.description,
      category: p.category,
      image: p.thumbnail,
    }
  } catch (error) {
    console.error('Error fetching product:', error)
    throw error
  }
}

// Optional: get products by category (DummyJSON supports /category/:cat)
export const getProductsByCategory = async (category) => {
  try {
    const response = await api.get(`/products/category/${category}`)
    const rawProducts = response.data.products || []
    return rawProducts.map(p => ({
      id: p.id,
      title: p.title,
      price: p.price,
      description: p.description,
      category: p.category,
      image: p.thumbnail,
    }))
  } catch (error) {
    console.error('Error fetching by category:', error)
    return []
  }
}

// Get list of all categories
export const getCategories = async () => {
  try {
    const response = await api.get('/products/categories')
    return response.data // returns array of category strings
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}

// Auth mocks (unchanged)
export const loginUser = async (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email && password) {
        resolve({ id: 1, email, name: email.split('@')[0], token: 'mock-jwt-token' })
      } else {
        reject(new Error('Invalid credentials'))
      }
    }, 1000)
  })
}

export const registerUser = async (name, email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (name && email && password) {
        resolve({ id: Date.now(), name, email, token: 'mock-jwt-token' })
      } else {
        reject(new Error('Registration failed'))
      }
    }, 1000)
  })
}

export default api