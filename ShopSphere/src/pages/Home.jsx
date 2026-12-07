import { useMemo, useState } from 'react'
import { ArrowDownUp, Search, SlidersHorizontal, Sparkles } from 'lucide-react'
import { useProducts } from '../hooks/useProducts'
import ProductGrid from '../components/ProductGrid'
import Loader from '../components/Loader'
import ErrorState from '../components/ErrorState'

export default function Home() {
  const { products, categories, loading, error } = useProducts()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('featured')

  const visibleProducts = useMemo(() => {
    let result = products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase().trim())
      const matchesCategory = category === 'all' || product.category === category
      return matchesSearch && matchesCategory
    })
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'rating') result = [...result].sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
    return result
  }, [products, search, category, sort])

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={14} /> THE EVERYDAY EDIT</span>
          <h1>Find your next<br /><em>favourite thing.</em></h1>
          <p>A little inspiration for your everyday. Explore considered picks across style, tech and home.</p>
          <a href="#shop" className="hero-link">Explore the collection <span>↘</span></a>
          <div className="hero-footnote"><span className="hero-dot" /> Curated for curious people</div>
        </div>
        <div className="hero-art">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="hero-sun" />
          <div className="hero-art-card card-one"><span>01 / STYLE</span><b>Wear<br />your story.</b><div className="art-shape shape-one" /></div>
          <div className="hero-art-card card-two"><span>02 / OBJECTS</span><b>Made for<br />the moments.</b><div className="art-shape shape-two" /></div>
          <div className="hero-sticker">GOOD<br />THINGS<br /><span>INSIDE</span></div>
        </div>
      </section>

      <section className="trust-strip">
        <div><span>✳</span> Fresh finds, always</div><div><span>↗</span> Easy browsing</div><div><span>♡</span> Save what you love</div>
      </section>

      <section className="shop-section section-wrap" id="shop">
        <div className="section-heading">
          <div><span className="eyebrow">THE COLLECTION</span><h2>Browse the good stuff<span>.</span></h2></div>
          <p>Thoughtful picks for wherever<br />your day takes you.</p>
        </div>
        <div className="shop-toolbar">
          <label className="search-field"><Search size={18} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." /></label>
          <div className="filter-control"><SlidersHorizontal size={16} /><select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category"><option value="all">All categories</option>{categories.map(item => <option key={item} value={item}>{item}</option>)}</select></div>
          <div className="filter-control sort-control"><ArrowDownUp size={16} /><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></div>
          <span className="result-count">{visibleProducts.length} items</span>
        </div>
        {loading ? <Loader /> : error ? <ErrorState message={error} /> : <ProductGrid products={visibleProducts} />}
      </section>
    </>
  )
}