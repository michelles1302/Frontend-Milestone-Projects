import { Heart, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { formatPrice } from '../utils/format'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const wished = isWishlisted(product.id)

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`} className="product-image-link" aria-label={`View ${product.title}`}>
          <img src={product.image} alt={product.title} loading="lazy" />
        </Link>
        <button className={`wishlist-button ${wished ? 'is-active' : ''}`} onClick={() => toggleWishlist(product)} aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}>
          <Heart size={17} fill={wished ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
        <div className="product-meta">
          <strong>{formatPrice(product.price)}</strong>
          <span className="rating"><Star size={13} fill="currentColor" /> {product.rating?.rate ?? '—'}</span>
        </div>
        <button className="add-button" onClick={() => addToCart(product)}>Add to bag <span>+</span></button>
      </div>
    </article>
  )
}