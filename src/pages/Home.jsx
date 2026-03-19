import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Leaf, Recycle, Globe, Truck, Handshake, Sprout, Home as HomeIcon, HardHat, Droplets, Dumbbell, Bug, Earth, TreePine, Sparkles } from 'lucide-react';
import logo from '../assets/icons/logo.png';
import heroMain from '../assets/images/hero-main.png';
import aboutMain from '../assets/images/about-main.jpg';
import aboutSmall from '../assets/images/about-small.jpg';
import './Home.css';

export default function Home() {
  const featured = PRODUCTS.filter(p => p.tags.includes('bestseller')).slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg-art">
          <div className="hero-circle c1"></div>
          <div className="hero-circle c2"></div>
          <div className="hero-leaf l1"><Leaf size={80} color="rgba(255,255,255,0.08)" /></div>
          <div className="hero-leaf l2"><Leaf size={50} color="rgba(255,255,255,0.08)" /></div>
        </div>
        <div className="hero-content container">
          <div className="hero-text">
            <span className="section-label fade-up fade-up-1" style={{ color: 'var(--coir-tan)' }}>100% Natural · Philippine-Made</span>
            <h1 className="fade-up fade-up-2">
              Sustainable<br />
              <em>Coconut Coir</em><br />
              Products
            </h1>
            <p className="hero-sub fade-up fade-up-3">
              From the rich coconut groves of the Philippines, we craft eco-friendly
              coir fiber products for your home, garden, and construction needs.
            </p>
            <div className="hero-btns fade-up fade-up-4">
              <Link to="/products" className="btn btn-primary btn-lg">Shop All Products</Link>
              <Link to="/storefront" className="btn btn-ghost btn-lg">Browse Storefront</Link>
            </div>
            <div className="hero-stats fade-up fade-up-4">
              <div className="stat"><strong>500+</strong><span>Products Sold</span></div>
              <div className="stat-divider"></div>
              <div className="stat"><strong>100%</strong><span>Eco-Friendly</span></div>
              <div className="stat-divider"></div>
              <div className="stat"><strong>PH</strong><span>Made in PH</span></div>
            </div>
          </div>
          <div className="hero-image-wrap">
            <div className="hero-image-frame">
              <img src={heroMain} alt="Coir Product" className="hero-img" />
              <div className="hero-badge-float">
                <Sprout size={16} color="var(--leaf-green)" /> Zero Waste
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO BANNER */}
      <section className="intro-strip">
        <div className="container">
          <div className="intro-grid">
            <div className="intro-item">
              <span className="intro-icon"><Recycle size={28} color="white" /></span>
              <div>
                <strong>Fully Biodegradable</strong>
                <p>Returns to nature safely</p>
              </div>
            </div>
            <div className="intro-item">
              <span className="intro-icon"><Globe size={28} color="white" /></span>
              <div>
                <strong>Eco-Friendly Mission</strong>
                <p>Reducing plastic waste</p>
              </div>
            </div>
            <div className="intro-item">
              <span className="intro-icon"><Truck size={28} color="white" /></span>
              <div>
                <strong>Nationwide Delivery</strong>
                <p>Fast shipping across PH</p>
              </div>
            </div>
            <div className="intro-item">
              <span className="intro-icon"><Handshake size={28} color="white" /></span>
              <div>
                <strong>Supports Farmers</strong>
                <p>Local livelihood program</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section">
        <div className="container about-grid">
          <div className="about-images">
            <img src={aboutMain} alt="Garden Products" className="about-img-main" />
            <img src={aboutSmall} alt="Coco Peat" className="about-img-sm" />
          </div>
          <div className="about-text">
            <span className="section-label">Who We Are</span>
            <h2>Crafting a Greener Future from the Philippines</h2>
            <p>
              Coconut coir — the fibrous outer husk of the coconut — has been an underutilized natural resource for decades. At Coirtex PH, we're pioneering a growing industry that transforms this waste material into durable, eco-friendly products used across homes, gardens, and construction sites nationwide.
            </p>
            <p>
              Every product we make supports Filipino farmers and artisans, reduces agricultural waste, and offers a sustainable alternative to synthetic materials. Our vision is a Philippines where nothing from the coconut goes to waste.
            </p>
            <div className="about-chips">
              <span className="chip"><Leaf size={14} style={{ verticalAlign: 'middle' }} /> Biodegradable</span>
              <span className="chip"><Droplets size={14} style={{ verticalAlign: 'middle' }} /> Water-Retaining</span>
              <span className="chip"><Dumbbell size={14} style={{ verticalAlign: 'middle' }} /> High Tensile Strength</span>
              <span className="chip"><Bug size={14} style={{ verticalAlign: 'middle' }} /> Natural Pest Resistance</span>
            </div>
            <Link to="/products" className="btn btn-primary" style={{ marginTop: '24px' }}>Explore Products →</Link>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-label">Top Picks</span>
              <h2>Featured Products</h2>
            </div>
            <Link to="/products" className="btn btn-outline">View All</Link>
          </div>
          <div className="products-grid">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* CATEGORY CARDS */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header center">
            <span className="section-label">Browse By Use</span>
            <h2>Our Product Categories</h2>
          </div>
          <div className="cat-grid">
            <Link to="/products?cat=garden" className="cat-card" style={{ '--cat-color': '#4A7C3F' }}>
              <div className="cat-icon"><Sprout size={36} color="#4A7C3F" /></div>
              <h3>Garden & Agriculture</h3>
              <p>Coco peat, hanging baskets, seedling trays, pot liners & more</p>
              <span className="cat-link">Shop Garden →</span>
            </Link>
            <Link to="/products?cat=home" className="cat-card" style={{ '--cat-color': '#9B6340' }}>
              <div className="cat-icon"><HomeIcon size={36} color="#9B6340" /></div>
              <h3>Home & Living</h3>
              <p>Door mats, bath mats, wall hangings & decorative coir pieces</p>
              <span className="cat-link">Shop Home →</span>
            </Link>
            <Link to="/products?cat=construction" className="cat-card" style={{ '--cat-color': '#5B7FA6' }}>
              <div className="cat-icon"><HardHat size={36} color="#5B7FA6" /></div>
              <h3>Construction</h3>
              <p>Erosion control mats, geo-textiles, insulation panels & ropes</p>
              <span className="cat-link">Shop Construction →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* PROMO BANNER */}
      <section className="promo-section">
        <div className="container">
          <div className="promo-card">
            <div className="promo-text">
              <span className="section-label" style={{ color: 'var(--leaf-light)' }}>Limited Time Offer</span>
              <h2>First Order Discount</h2>
              <p>Get <strong>10% off</strong> your first purchase when you register today. Use code: <code>COIR10</code></p>
              <div className="promo-btns">
                <Link to="/register" className="btn btn-primary">Register Now</Link>
                <Link to="/products" className="btn btn-ghost">Browse Products</Link>
              </div>
            </div>
            <div className="promo-img"><img src={logo} alt="" style={{ width: '120px', opacity: 0.15 }} /></div>
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY */}
      <section className="sustain-section">
        <div className="container">
          <div className="section-header center">
            <span className="section-label">Why Coir?</span>
            <h2>Built for Sustainability</h2>
          </div>
          <div className="sustain-grid">
            <div className="sustain-card">
              <div className="sustain-icon"><Earth size={36} color="var(--coir-brown)" /></div>
              <h4>Carbon Footprint</h4>
              <p>Coir processing produces significantly less carbon compared to synthetic fiber manufacturing.</p>
            </div>
            <div className="sustain-card">
              <div className="sustain-icon"><Droplets size={36} color="var(--coir-brown)" /></div>
              <h4>Water Conservation</h4>
              <p>Coco peat retains up to 8× its own weight in water, reducing irrigation needs by up to 50%.</p>
            </div>
            <div className="sustain-card">
              <div className="sustain-icon"><Sprout size={36} color="var(--coir-brown)" /></div>
              <h4>Soil Health</h4>
              <p>Biodegradable coir products enrich soil as they break down, promoting a natural lifecycle.</p>
            </div>
            <div className="sustain-card">
              <div className="sustain-icon"><TreePine size={36} color="var(--coir-brown)" /></div>
              <h4>Local Livelihoods</h4>
              <p>We partner with coconut farmers across Batangas, Quezon, and Davao to source raw materials.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header center">
            <span className="section-label">What Customers Say</span>
            <h2>Trusted by Filipino Families</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p>"The coco peat blocks are absolutely amazing for my vegetable garden. They hold moisture so well and my plants love it!"</p>
              <div className="testimonial-author">
                <div className="avatar">JR</div>
                <div><strong>Jose Reyes</strong><br /><small>Quezon City</small></div>
              </div>
            </div>
            <div className="testimonial-card">
              <p>"I ordered the erosion control mats for my sloped property. Delivery was fast and the quality exceeded expectations!"</p>
              <div className="testimonial-author">
                <div className="avatar">AL</div>
                <div><strong>Ana Lim</strong><br /><small>Batangas City</small></div>
              </div>
            </div>
            <div className="testimonial-card">
              <p>"Love that these products are eco-friendly and locally made. The door mat has lasted over a year without showing wear!"</p>
              <div className="testimonial-author">
                <div className="avatar">MC</div>
                <div><strong>Marco Cruz</strong><br /><small>Cebu City</small></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
