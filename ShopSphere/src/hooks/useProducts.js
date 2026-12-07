import { useEffect, useState } from 'react'

const API = 'https://fakestoreapi.com'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadStore() {
      try {
        setLoading(true)
        setError('')
        const [productResponse, categoryResponse] = await Promise.all([
          fetch(`${API}/products`, { signal: controller.signal }),
          fetch(`${API}/products/categories`, { signal: controller.signal }),
        ])
        if (!productResponse.ok || !categoryResponse.ok) throw new Error('We could not load the store right now.')
        const [productData, categoryData] = await Promise.all([
          productResponse.json(), categoryResponse.json(),
        ])
        setProducts(productData)
        setCategories(categoryData)
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Something went wrong. Please try again.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadStore()
    return () => controller.abort()
  }, [])

  return { products, categories, loading, error }
}