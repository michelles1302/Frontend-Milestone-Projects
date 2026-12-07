import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart()
  const [submitted, setSubmitted] = useState(false)
  if (!cart.length && !submitted) return <Navigate to="/cart" replace />
  if (submitted) return <section className="empty-cart section-wrap"><div className="success-icon"><CheckCircle2 size={34} /></div><span className="eyebrow">ORDER CONFIRMED</span><h1>You're all<br /><em>set.</em></h1><p>This is a demo checkout. No payment was processed.</p><Link to="/" className="primary-button">Back to shopping</Link></section>

  return (
    <section className="checkout-section section-wrap">
      <span className="eyebrow">ALMOST THERE</span><h1>Checkout<span>.</span></h1>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={e => { e.preventDefault(); clearCart(); setSubmitted(true) }}>
          <h2>Delivery details</h2>
          <div className="form-row"><label>First name<input required placeholder="Alex" /></label><label>Last name<input required placeholder="Morgan" /></label></div>
          <label>Email address<input type="email" required placeholder="alex@example.com" /></label>
          <label>Address<input required placeholder="Street address" /></label>
          <div className="form-row"><label>City<input required placeholder="City" /></label><label>Postal code<input required placeholder="Postal code" /></label></div>
          <button className="primary-button" type="submit">Place demo order · {formatPrice(subtotal)}</button>
          <p className="demo-note">This is a frontend-only checkout simulation. Do not enter real payment details.</p>
        </form>
        <aside className="order-summary"><span className="eyebrow">IN YOUR BAG</span><h2>{cart.length} products</h2>{cart.map(item => <div className="checkout-item" key={item.id}><span>{item.title} × {item.quantity}</span><strong>{formatPrice(item.price * item.quantity)}</strong></div>)}<div className="summary-total"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div></aside>
      </div>
    </section>
  )
}