import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, Package, Tag, Leaf, Eye, EyeOff, Globe, Facebook } from 'lucide-react';
import logo from '../assets/icons/logo.png';
import './Login.css';

export default function Login() {
  const navigate = useNavigate();
  const { showToast } = useCart();
  const { login, isLoggedIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});
  // General error message (e.g. "No account found")
  const [authError, setAuthError] = useState('');

  // If already logged in, redirect to home
  if (isLoggedIn) {
    navigate('/');
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    setAuthError('');

    // Basic field validation
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailReg.test(email.trim())) errs.email = true;
    if (!password) errs.password = true;

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    // Attempt login against registered users
    const result = login(email.trim(), password);

    if (!result.success) {
      // Show the specific error (no account / wrong password)
      setAuthError(result.error);
      return;
    }

    // Login succeeded
    showToast('Signed in successfully!');
    setTimeout(() => navigate('/'), 600);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-visual">
        <div className="logo-icon" style={{ width: '60px', height: '60px', marginBottom: '24px' }}>
          <img src={logo} alt="Coirtex" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
        </div>
        <h2>Welcome Back to Coirtex PH</h2>
        <p>Sign in to track your orders, manage your profile, and explore our full range of eco-friendly coir products.</p>
        <div className="auth-perks">
          <div className="auth-perk"><div className="auth-perk-icon"><ShoppingCart size={16} color="white" /></div> Access your cart and saved items</div>
          <div className="auth-perk"><div className="auth-perk-icon"><Package size={16} color="white" /></div> Track your orders in real time</div>
          <div className="auth-perk"><div className="auth-perk-icon"><Tag size={16} color="white" /></div> Exclusive deals for registered users</div>
          <div className="auth-perk"><div className="auth-perk-icon"><Leaf size={16} color="white" /></div> Join our eco-friendly community</div>
        </div>
      </div>

      <div className="auth-form-wrap">
        <div className="auth-card fade-up">
          <div className="auth-logo">
            <div className="logo-icon">
              <img src={logo} alt="Coirtex" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
            </div>
            <div className="logo-text">
              <span className="logo-name">Coirtex PH</span>
              <span className="logo-sub">Natural Fiber Products</span>
            </div>
          </div>
          <h1>Sign In</h1>
          <p className="auth-subtitle">Enter your credentials to access your account.</p>

          {/* General auth error banner */}
          {authError && (
            <div style={{
              background: '#FFE0E0', color: '#dc3545', padding: '12px 16px',
              borderRadius: 'var(--radius-sm)', fontSize: '0.88rem', fontWeight: 600,
              marginBottom: '20px', border: '1px solid #dc3545'
            }}>
              {authError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="you@email.com" autoComplete="email"
                className={errors.email ? 'error' : ''} value={email} onChange={e => { setEmail(e.target.value); setAuthError(''); }} />
              <p className={`error-msg ${errors.email ? 'show' : ''}`}>Please enter a valid email address.</p>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="password-field">
                <input type={showPw ? 'text' : 'password'} id="password" placeholder="Your password" autoComplete="current-password"
                  className={errors.password ? 'error' : ''} value={password} onChange={e => { setPassword(e.target.value); setAuthError(''); }} />
                <button type="button" className="show-pw-btn" onClick={() => setShowPw(!showPw)}>
                  {showPw ? <EyeOff size={18} color="var(--text-light)" /> : <Eye size={18} color="var(--text-light)" />}
                </button>
              </div>
              <p className={`error-msg ${errors.password ? 'show' : ''}`}>Password is required.</p>
            </div>

            <div className="forgot-link"><a href="#">Forgot password?</a></div>
            <button type="submit" className="auth-submit">Sign In →</button>
          </form>

          <div className="divider-line">or continue with</div>
          <div className="social-login">
            <button className="social-login-btn" type="button"><Globe size={16} /> Google</button>
            <button className="social-login-btn" type="button"><Facebook size={16} /> Facebook</button>
          </div>

          <p className="auth-footer-text">
            Don't have an account? <Link to="/register">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
