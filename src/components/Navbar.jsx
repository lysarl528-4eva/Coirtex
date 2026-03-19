import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, X, User } from 'lucide-react';
import logo from '../assets/icons/logo.png';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { getCartCount } = useCart();
  const { isLoggedIn, currentUser } = useAuth();
  const location = useLocation();
  const cartCount = getCartCount();

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="navbar-logo">
            <div className="logo-icon">
              <img src={logo} alt="Coirtex" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
            </div>
            <div className="logo-text">
              <span className="logo-name">Coirtex PH</span>
              <span className="logo-sub">Natural Fiber Products</span>
            </div>
          </Link>
          <div className="navbar-links">
            <Link to="/" className={`nav-link ${isActive('/') && location.pathname === '/' ? 'active' : ''}`}>Home</Link>
            <Link to="/storefront" className={`nav-link ${isActive('/storefront') ? 'active' : ''}`}>Storefront</Link>
            <Link to="/products" className={`nav-link ${isActive('/products') ? 'active' : ''}`}>Products</Link>
            {/* Only show Orders and Profile links when logged in */}
            {isLoggedIn && <Link to="/transactions" className={`nav-link ${isActive('/transactions') ? 'active' : ''}`}>Orders</Link>}
            {isLoggedIn && <Link to="/profile" className={`nav-link ${isActive('/profile') ? 'active' : ''}`}>Profile</Link>}
          </div>
          <div className="navbar-actions">
            <Link to="/cart" className="cart-btn">
              <ShoppingCart size={16} /> Cart
              <span className="cart-badge" style={{ display: cartCount > 0 ? 'flex' : 'none' }}>{cartCount}</span>
            </Link>
            {/* Show user name if logged in, otherwise show Sign In button */}
            {isLoggedIn ? (
              <Link to="/profile" className="btn btn-primary btn-sm" style={{ gap: '6px' }}>
                <User size={14} /> {currentUser.name.split(' ')[0]}
              </Link>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm">Sign In</Link>
            )}
            <button className="hamburger" onClick={() => setMobileOpen(true)} aria-label="Menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </nav>
      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`} id="mobileNav">
        <button className="mobile-nav-close" onClick={() => setMobileOpen(false)}><X size={28} /></button>
        <Link to="/" className="nav-link" onClick={() => setMobileOpen(false)}>Home</Link>
        <Link to="/storefront" className="nav-link" onClick={() => setMobileOpen(false)}>Storefront</Link>
        <Link to="/products" className="nav-link" onClick={() => setMobileOpen(false)}>Products</Link>
        <Link to="/cart" className="nav-link" onClick={() => setMobileOpen(false)}>Cart</Link>
        {isLoggedIn && <Link to="/transactions" className="nav-link" onClick={() => setMobileOpen(false)}>Orders</Link>}
        {isLoggedIn && <Link to="/profile" className="nav-link" onClick={() => setMobileOpen(false)}>Profile</Link>}
        {isLoggedIn ? (
          <Link to="/profile" className="btn btn-primary" onClick={() => setMobileOpen(false)}>{currentUser.name.split(' ')[0]}</Link>
        ) : (
          <Link to="/login" className="btn btn-primary" onClick={() => setMobileOpen(false)}>Sign In</Link>
        )}
      </div>
    </>
  );
}
