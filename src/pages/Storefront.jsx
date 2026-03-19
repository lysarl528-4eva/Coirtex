import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Leaf, Flame, Star, TrendingUp, Sprout, Home as HomeIcon, HardHat, Tag, BadgePlus } from 'lucide-react';
import bannerGarden from '../assets/images/banner-garden.jpg';
import bannerHome from '../assets/images/banner-home.jpg';
import './Storefront.css';

const LABEL_MAP = { all: 'All Products', new: 'New Arrivals', trending: 'Trending Now', bestseller: 'Best Sellers', garden: 'Garden & Agriculture', home: 'Home & Living', construction: 'Construction' };
const TITLE_MAP = { all: 'Our Full Collection', new: 'Fresh Off the Shelf', trending: 'Flying Off Shelves', bestseller: 'Customer Favourites', garden: 'Garden Products', home: 'Home Products', construction: 'Construction Products' };

export default function Storefront() {
  const [activeTab, setActiveTab] = useState('all');

  const filtered = useMemo(() => {
    if (['all', 'garden', 'home', 'construction'].includes(activeTab)) {
      return activeTab === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeTab);
    }
    return PRODUCTS.filter(p => p.tags.includes(activeTab));
  }, [activeTab]);

  const tabs = [
    { key: 'all', label: 'All' },
    { key: 'new', label: 'New Arrivals', icon: <BadgePlus size={14} /> },
    { key: 'trending', label: 'Trending', icon: <TrendingUp size={14} /> },
    { key: 'bestseller', label: 'Best Sellers', icon: <Star size={14} /> },
    { key: 'garden', label: 'Garden', icon: <Sprout size={14} /> },
    { key: 'home', label: 'Home', icon: <HomeIcon size={14} /> },
    { key: 'construction', label: 'Construction', icon: <HardHat size={14} /> },
  ];

  return (
    <>
      {/* Store Hero */}
      <div className="store-hero">
        <div className="store-hero-inner">
          <div>
            <span className="section-label" style={{ color: 'var(--leaf-pale)' }}><Leaf size={14} style={{ verticalAlign: 'middle' }} /> Eco Store</span>
            <h1>Coirtex Storefront</h1>
            <p>Discover our curated collection of natural coconut coir products, handcrafted with Filipino artistry.</p>
            <div className="store-badge-row">
              <span className="store-badge"><Flame size={12} /> New Arrivals</span>
              <span className="store-badge"><Star size={12} /> Best Sellers</span>
              <span className="store-badge"><TrendingUp size={12} /> Trending Now</span>
              <span className="store-badge"><Tag size={12} /> Use code COIR10</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="store-tabs">
        <div className="store-tabs-inner">
          {tabs.map(tab => (
            <button
              key={tab.key}
              className={`store-tab ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.icon && <>{tab.icon} </>}{tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Banners */}
      <div className="banner-grid">
        <Link to="/products?cat=garden" className="banner-card">
          <img src={bannerGarden} alt="Garden" />
          <div className="banner-overlay">
            <span>Featured Category</span>
            <h3>Garden & Agriculture</h3>
            <span className="btn btn-primary btn-sm">Shop Now</span>
          </div>
        </Link>
        <Link to="/products?cat=home" className="banner-card banner-card-sm">
          <img src={bannerHome} alt="Home" />
          <div className="banner-overlay">
            <span>Best Sellers</span>
            <h3>Home & Living</h3>
            <span className="btn btn-ghost btn-sm" style={{ marginTop: '8px' }}>Explore</span>
          </div>
        </Link>
      </div>

      {/* Products Grid */}
      <div className="store-section">
        <div className="store-section-header">
          <div>
            <span className="section-label">{LABEL_MAP[activeTab] || 'Products'}</span>
            <h2>{TITLE_MAP[activeTab] || 'Products'}</h2>
          </div>
          <Link to="/products" className="view-all">View All →</Link>
        </div>
        <div className="store-grid">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </>
  );
}
