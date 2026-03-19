import { Link } from 'react-router-dom';
import { Globe, Facebook, Instagram, Twitter } from 'lucide-react';
import logo from '../assets/icons/logo.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="navbar-logo" style={{ marginBottom: '4px' }}>
            <div className="logo-icon">
              <img src={logo} alt="Coirtex" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
            </div>
            <div className="logo-text">
              <span className="logo-name">Coirtex PH</span>
              <span className="logo-sub">Natural Fiber Products</span>
            </div>
          </Link>
          <p className="footer-desc">Transforming coconut husks into sustainable, high-quality products. Proudly made in the Philippines — for the world.</p>
          <div className="footer-social">
            <div className="social-icon"><Globe size={16} /></div>
            <div className="social-icon"><Facebook size={16} /></div>
            <div className="social-icon"><Instagram size={16} /></div>
            <div className="social-icon"><Twitter size={16} /></div>
          </div>
        </div>
        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            <li><Link to="/storefront">Storefront</Link></li>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/products?cat=garden">Garden</Link></li>
            <li><Link to="/products?cat=home">Home</Link></li>
            <li><Link to="/products?cat=construction">Construction</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Account</h4>
          <ul>
            <li><Link to="/login">Sign In</Link></li>
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/cart">My Cart</Link></li>
            <li><Link to="/transactions">Order History</Link></li>
            <li><Link to="/profile">My Profile</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Sustainability</a></li>
            <li><a href="#">Wholesale</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copy">&copy; 2025 Coirtex PH. All rights reserved.</p>
        <p className="footer-disclaimer">For educational purposes only, and no copyright infringement is intended.</p>
      </div>
    </footer>
  );
}
