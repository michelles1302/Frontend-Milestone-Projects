import { createContext, useContext, useEffect, useState } from 'react'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('shopsphere-wishlist') || '[]') }
    catch { return [] }
  })
  useEffect(() => localStorage.setItem('shopsphere-wishlist', JSON.stringify(wishlist)), [wishlist])

  const toggleWishlist = (product) => setWishlist(current =>
    current.some(item => item.id === product.id)
      ? current.filter(item => item.id !== product.id)
      : [...current, product]
  )
  const isWishlisted = (id) => wishlist.some(item => item.id === id)
  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) throw new Error('useWishlist must be used inside WishlistProvider')
  return context
}