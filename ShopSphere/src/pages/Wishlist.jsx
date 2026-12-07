import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'
import ProductGrid from '../components/ProductGrid'

export default function Wishlist() {
  const { wishlist } = useWishlist()
  return (
    <section className="section-wrap simple-page">
      <div className="section-heading"><div><span className="eyebrow">SAVED FOR LATER</span><h1>Your wishlist<span>.</span></h1></div></div>
      {wishlist.length ? <ProductGrid products={wishlist} /> : <div className="empty-results"><Heart size={30} /><h3>Your wishlist is taking a little break.</h3><p>Tap the heart on anything you like to save it here.</p><Link to="/" className="text-link">Explore products →</Link></div>}
    </section>
  )
}