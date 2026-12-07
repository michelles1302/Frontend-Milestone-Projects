import { Heart, Moon, ShoppingBag, Sun, Store } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar({ dark, onToggleTheme }) {
  const { itemCount } = useCart()
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand" aria-label="ShopSphere home">
          <span className="brand-mark"><Store size={19} /></span>
          <span>shop<span className="brand-accent">sphere</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLink to="/" end>Discover</NavLink>
          <NavLink to="/#shop">Shop all</NavLink>
          <NavLink to="/wishlist">Wishlist</NavLink>
        </nav>
        <div className="nav-actions">
          <button className="icon-button theme-toggle" onClick={onToggleTheme} aria-label="Toggle theme">
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link to="/wishlist" className="icon-button wishlist-nav" aria-label="Wishlist"><Heart size={20} /></Link>
          <Link to="/cart" className="cart-nav">
            <ShoppingBag size={19} /><span className="cart-label">Cart</span>
            <span className="cart-count">{itemCount}</span>
          </Link>
        </div>
      </div>
    </header>
  )
}