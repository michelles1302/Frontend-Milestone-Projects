import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Heart, Minus, Plus, ShoppingBag, Star } from 'lucide-react'
import { useProduct } from '../hooks/useProduct'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { formatPrice } from '../utils/format'
import Loader from '../components/Loader'
import ErrorState from '../components/ErrorState'

export default function ProductDetails() {
  const { id } = useParams()
  const { product, loading, error } = useProduct(id)
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  if (loading) return <Loader label="Loading product details..." />
  if (error || !product) return <ErrorState message={error || 'We could not find that product.'} />

  return (
    <section className="detail-section section-wrap">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to discover</Link>
      <div className="detail-layout">
        <div className="detail-image"><img src={product.image} alt={product.title} /></div>
        <div className="detail-copy">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="detail-rating"><span className="rating"><Star size={15} fill="currentColor" /> {product.rating?.rate}</span><span>{product.rating?.count} reviews</span></div>
          <div className="detail-price">{formatPrice(product.price)}</div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-actions">
            <button className="primary-button" onClick={() => addToCart(product)}><ShoppingBag size={17} /> Add to bag</button>
            <button className={`secondary-icon-button ${isWishlisted(product.id) ? 'is-active' : ''}`} onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist"><Heart size={19} fill={isWishlisted(product.id) ? 'currentColor' : 'none'} /></button>
          </div>
          <div className="detail-perks"><div>✓ <span>Simple, secure demo checkout</span></div><div>✓ <span>Cart saved on this device</span></div><div>✓ <span>Product data from Fake Store API</span></div></div>
        </div>
      </div>
    </section>
  )
}