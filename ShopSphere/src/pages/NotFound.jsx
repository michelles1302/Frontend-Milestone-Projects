import { Link } from 'react-router-dom'

export default function NotFound() {
  return <section className="empty-cart section-wrap"><span className="eyebrow">404 / WRONG TURN</span><h1>Page not<br /><em>found.</em></h1><p>We couldn't find the page you were looking for.</p><Link to="/" className="primary-button">Back to the good stuff</Link></section>
}