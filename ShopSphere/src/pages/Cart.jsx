import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, itemCount, subtotal } = useCart()
  const shipping = subtotal > 0 ? (subtotal >= 100 ? 0 : 7.5) : 0
  const total = subtotal + shipping

  if (!cart.length) return (
    <section className="empty-cart section-wrap">
      <div className="empty-cart-icon"><ShoppingBag size={30} /></div>
      <span className="eyebrow">YOUR BAG IS WAITING</span>
      <h1>Nothing in here<br /><em>just yet.</em></h1>
      <p>Looks like you haven't found your next favourite thing.</p>
      <Link to="/" className="primary-button">Continue shopping <ArrowRight size={17} /></Link>
    </section>
  )

  return (
    <section className="cart-section section-wrap">
      <div className="section-heading cart-heading"><div><span className="eyebrow">YOUR SELECTION</span><h1>Shopping bag<span>.</span></h1></div><span className="cart-items-label">{itemCount} items</span></div>
      <div className="cart-layout">
        <div className="cart-list">
          {cart.map(item => (
            <article className="cart-item" key={item.id}>
              <Link to={`/product/${item.id}`} className="cart-item-image"><img src={item.image} alt={item.title} /></Link>
              <div className="cart-item-info">
                <span className="product-category">{item.category}</span>
                <Link to={`/product/${item.id}`} className="cart-item-title">{item.title}</Link>
                <strong>{formatPrice(item.price)}</strong>
                <div className="quantity-control">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1} aria-label="Decrease quantity"><Minus size={14} /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity"><Plus size={14} /></button>
                </div>
              </div>
              <div className="cart-item-end"><strong>{formatPrice(item.price * item.quantity)}</strong><button className="remove-button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.title}`}><Trash2 size={17} /></button></div>
            </article>
          ))}
          <Link to="/" className="continue-link">← Continue shopping</Link>
        </div>
        <aside className="order-summary">
          <span className="eyebrow">THE TOTAL</span><h2>Order summary</h2>
          <div className="summary-line"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
          <p className="shipping-note">{subtotal >= 100 ? 'You unlocked free shipping.' : `Spend ${formatPrice(Math.max(0, 100 - subtotal))} more for free shipping.`}</p>
          <div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
          <Link to="/checkout" className="primary-button checkout-button">Continue to checkout <ArrowRight size={17} /></Link>
          <p className="demo-note">Demo project — no payment will be collected.</p>
        </aside>
      </div>
    </section>
  )
}