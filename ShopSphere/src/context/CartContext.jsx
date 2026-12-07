import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('shopsphere-cart') || '[]') }
    catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('shopsphere-cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    setCart(current => {
      const found = current.find(item => item.id === product.id)
      return found
        ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }]
    })
  }

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return
    setCart(current => current.map(item => item.id === id ? { ...item, quantity } : item))
  }

  const removeFromCart = (id) => setCart(current => current.filter(item => item.id !== id))
  const clearCart = () => setCart([])
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const value = useMemo(() => ({
    cart, addToCart, updateQuantity, removeFromCart, clearCart, itemCount, subtotal,
  }), [cart, itemCount, subtotal])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}