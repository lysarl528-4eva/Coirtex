import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import PageHero from '../components/PageHero';
import { Search, Sprout, Home as HomeIcon, HardHat, BadgePlus, TrendingUp, Star } from 'lucide-react';
import './Products.css';

export default function Products() {
  const [searchParams] = useSearchParams();
  const urlCat = searchParams.get('cat');

  const [category, setCategory] = useState(urlCat || 'all');
  const [tags, setTags] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');

  useEffect(() => {
    if (urlCat) setCategory(urlCat);
  }, [urlCat]);

  const filtered = useMemo(() => {
    const minP = parseFloat(minPrice) || 0;
    const maxP = parseFloat(maxPrice) || Infinity;
    const q = search.trim().toLowerCase();

    let list = PRODUCTS.filter(p => {
      const catOk = category === 'all' || p.category === category;
      const tagOk = tags.length === 0 || tags.some(t => p.tags.includes(t));
      const priceOk = p.price >= minP && p.price <= maxP;
      const searchOk = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return catOk && tagOk && priceOk && searchOk;
    });

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'name-az') list = [...list].sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [category, tags, minPrice, maxPrice, search, sort]);

  const toggleTag = (tag) => {
    setTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const resetFilters = () => {
    setCategory('all');
    setTags([]);
    setMinPrice('');
    setMaxPrice('');
    setSearch('');
    setSort('default');
  };

  return (
    <>
      <PageHero label="Product Catalog" title="All Products" subtitle="Browse our complete range of eco-friendly coconut coir products." />

      <div className="products-page">
        <div className="products-layout">
          {/* Sidebar Filters */}
          <aside className="sidebar">
            <p className="sidebar-title">Filters</p>

            <div className="filter-group">
              <p className="sidebar-title">Category</p>
              {[
                { val: 'all', label: 'All Categories', icon: null },
                { val: 'garden', label: 'Garden & Agriculture', icon: <Sprout size={14} /> },
                { val: 'home', label: 'Home & Living', icon: <HomeIcon size={14} /> },
                { val: 'construction', label: 'Construction', icon: <HardHat size={14} /> },
              ].map(cat => (
                <label key={cat.val}>
                  <input type="radio" name="cat" value={cat.val} checked={category === cat.val} onChange={() => setCategory(cat.val)} />
                  {cat.icon && <>{cat.icon} </>}{cat.label}
                </label>
              ))}
            </div>

            <div className="filter-group">
              <p className="sidebar-title">Tags</p>
              <label>
                <input type="checkbox" checked={tags.includes('new')} onChange={() => toggleTag('new')} /> <BadgePlus size={14} /> New Arrivals
              </label>
              <label>
                <input type="checkbox" checked={tags.includes('trending')} onChange={() => toggleTag('trending')} /> <TrendingUp size={14} /> Trending
              </label>
              <label>
                <input type="checkbox" checked={tags.includes('bestseller')} onChange={() => toggleTag('bestseller')} /> <Star size={14} /> Best Sellers
              </label>
            </div>

            <div className="filter-group">
              <p className="sidebar-title">Price Range ({'\u20B1'})</p>
              <div className="price-inputs">
                <div className="price-field">
                  <span className="price-prefix">{'\u20B1'}</span>
                  <input type="number" placeholder="Min" min="0" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
                </div>
                <span className="price-dash">&ndash;</span>
                <div className="price-field">
                  <span className="price-prefix">{'\u20B1'}</span>
                  <input type="number" placeholder="Max" min="0" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
                </div>
              </div>
            </div>

            <button className="filter-reset" onClick={resetFilters}>Reset</button>
          </aside>

          {/* Main Products */}
          <div className="products-main">
            <div className="products-toolbar">
              <div className="search-box">
                <span className="search-icon"><Search size={16} color="var(--text-light)" /></span>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
              <span className="results-count">{filtered.length} product{filtered.length !== 1 ? 's' : ''} found</span>
              <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
                <option value="default">Sort: Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-az">Name: A-Z</option>
              </select>
            </div>
            <div className="products-grid-main">
              {filtered.length === 0 ? (
                <div className="no-results">
                  <div className="icon"><Search size={48} color="var(--text-light)" /></div>
                  <h3>No products found</h3>
                  <p>Try adjusting your filters or search term.</p>
                  <button className="btn btn-outline btn-sm" onClick={resetFilters}>Reset Filters</button>
                </div>
              ) : (
                filtered.map(p => <ProductCard key={p.id} product={p} />)
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
