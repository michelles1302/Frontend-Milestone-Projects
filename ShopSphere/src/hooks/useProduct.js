import { useEffect, useState } from 'react'

export function useProduct(id) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadProduct() {
      try {
        setLoading(true)
        setError('')
        const response = await fetch(`https://fakestoreapi.com/products/${id}`, { signal: controller.signal })
        if (!response.ok) throw new Error('Product not found.')
        const data = await response.json()
        if (!data?.id) throw new Error('Product not found.')
        setProduct(data)
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Unable to load this product.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadProduct()
    return () => controller.abort()
  }, [id])

  return { product, loading, error }
}