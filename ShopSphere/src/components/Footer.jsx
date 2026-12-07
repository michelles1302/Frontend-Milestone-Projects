import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link to="/" className="brand footer-brand"><span className="brand-mark">s</span><span>shop<span className="brand-accent">sphere</span></span></Link>
        <p>Good finds. Better everyday.</p>
        <span className="footer-note">Demo storefront · Powered by Fake Store API</span>
      </div>
    </footer>
  )
}