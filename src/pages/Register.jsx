import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';
import logo from '../assets/icons/logo.png';
import './Register.css';

export default function Register() {
  const navigate = useNavigate();
  const { showToast } = useCart();
  const { signup, isLoggedIn } = useAuth();
  const [form, setForm] = useState({ fullname: '', email: '', mobile: '', address: '', password: '', confirmPw: '' });
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [strength, setStrength] = useState({ pct: '0%', color: '#dc3545', label: '' });
  const [authError, setAuthError] = useState('');

  // If already logged in, redirect to home
  if (isLoggedIn) {
    navigate('/');
    return null;
  }

  const update = (field, val) => {
    setForm(prev => ({ ...prev, [field]: val }));
    if (field === 'password') checkStrength(val);
    setAuthError('');
  };

  const checkStrength = (val) => {
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    const colors = ['#dc3545', '#fd7e14', '#ffc107', '#28a745'];
    const labels = ['Too short', 'Weak', 'Fair', 'Strong'];
    const pcts = ['15%', '35%', '65%', '100%'];
    if (val.length === 0) { setStrength({ pct: '0%', color: '#dc3545', label: '' }); return; }
    const idx = Math.max(0, score - 1);
    setStrength({ pct: pcts[idx], color: colors[idx], label: 'Password strength: ' + labels[idx] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    const errs = {};

    // Field validation
    if (form.fullname.trim().length <= 2) errs.fullname = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = true;
    if (!/^(09|\+639)\d{9}$/.test(form.mobile.replace(/\s/g, ''))) errs.mobile = true;
    if (form.address.trim().length <= 5) errs.address = true;
    if (form.password.length < 8) errs.password = true;
    if (form.password !== form.confirmPw || !form.confirmPw) errs.confirmPw = true;
    if (!terms) errs.terms = true;

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    // Attempt signup via AuthContext — saves to localStorage
    const result = signup({
      name: form.fullname.trim(),
      email: form.email.trim(),
      mobile: form.mobile.trim(),
      address: form.address.trim(),
      password: form.password,
    });

    if (!result.success) {
      setAuthError(result.error);
      return;
    }

    // Signup succeeded — redirect to login so they can sign in
    showToast('Account created! Please sign in.');
    setTimeout(() => navigate('/login'), 1200);
  };

  return (
    <div className="reg-wrapper">
      <div className="auth-visual">
        <div className="logo-icon" style={{ width: '60px', height: '60px', marginBottom: '24px' }}>
          <img src={logo} alt="Coirtex" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
        </div>
        <h2>Join Coirtex PH</h2>
        <p>Create your free account and start shopping our sustainable coconut coir products today.</p>
        <div className="step-list">
          <div className="step-item"><div className="step-num-reg">1</div> Fill in your personal details</div>
          <div className="step-item"><div className="step-num-reg">2</div> Set a secure password</div>
          <div className="step-item"><div className="step-num-reg">3</div> Confirm and create your account</div>
          <div className="step-item"><div className="step-num-reg">4</div> Start shopping eco-friendly products!</div>
        </div>
      </div>

      <div className="reg-form-wrap">
        <div className="reg-card fade-up">
          <div className="auth-logo">
            <div className="logo-icon">
              <img src={logo} alt="Coirtex" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
            </div>
            <div className="logo-text">
              <span className="logo-name">Coirtex PH</span>
              <span className="logo-sub">Natural Fiber Products</span>
            </div>
          </div>
          <h1>Create Account</h1>
          <p className="auth-subtitle">All fields are required unless marked optional.</p>

          {/* Auth error banner (e.g. duplicate email) */}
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
            <div className="form-group"><label htmlFor="fullname">Complete Name</label>
              <input type="text" id="fullname" placeholder="e.g. Maria Santos" autoComplete="name" className={errors.fullname ? 'error' : ''} value={form.fullname} onChange={e => update('fullname', e.target.value)} />
              <p className={`error-msg ${errors.fullname ? 'show' : ''}`}>Full name is required.</p></div>

            <div className="form-group"><label htmlFor="reg-email">Email Address</label>
              <input type="email" id="reg-email" placeholder="you@email.com" autoComplete="email" className={errors.email ? 'error' : ''} value={form.email} onChange={e => update('email', e.target.value)} />
              <p className={`error-msg ${errors.email ? 'show' : ''}`}>Please enter a valid email address.</p></div>

            <div className="form-group"><label htmlFor="mobile">Mobile Number</label>
              <input type="tel" id="mobile" placeholder="+63 9XX XXX XXXX" autoComplete="tel" className={errors.mobile ? 'error' : ''} value={form.mobile} onChange={e => update('mobile', e.target.value)} />
              <p className={`error-msg ${errors.mobile ? 'show' : ''}`}>Enter a valid PH mobile number (11 digits starting with 09).</p></div>

            <div className="form-group"><label htmlFor="address">Delivery Address</label>
              <input type="text" id="address" placeholder="Street, Barangay, City, Province, ZIP" autoComplete="street-address" className={errors.address ? 'error' : ''} value={form.address} onChange={e => update('address', e.target.value)} />
              <p className={`error-msg ${errors.address ? 'show' : ''}`}>Address is required.</p></div>

            <div className="form-group"><label htmlFor="reg-password">Password</label>
              <div className="password-field">
                <input type={showPw ? 'text' : 'password'} id="reg-password" placeholder="Min. 8 characters" autoComplete="new-password" className={errors.password ? 'error' : ''} value={form.password} onChange={e => update('password', e.target.value)} />
                <button type="button" className="show-pw-btn" onClick={() => setShowPw(!showPw)}>{showPw ? <EyeOff size={18} color="var(--text-light)" /> : <Eye size={18} color="var(--text-light)" />}</button>
              </div>
              <div className="pw-strength"><div className="pw-strength-bar" style={{ width: strength.pct, background: strength.color }}></div></div>
              <p className="pw-hint">{strength.label || 'Use 8+ characters with letters and numbers.'}</p>
              <p className={`error-msg ${errors.password ? 'show' : ''}`}>Password must be at least 8 characters.</p></div>

            <div className="form-group"><label htmlFor="confirmPw">Confirm Password</label>
              <div className="password-field">
                <input type={showConfirmPw ? 'text' : 'password'} id="confirmPw" placeholder="Re-enter your password" autoComplete="new-password" className={errors.confirmPw ? 'error' : ''} value={form.confirmPw} onChange={e => update('confirmPw', e.target.value)} />
                <button type="button" className="show-pw-btn" onClick={() => setShowConfirmPw(!showConfirmPw)}>{showConfirmPw ? <EyeOff size={18} color="var(--text-light)" /> : <Eye size={18} color="var(--text-light)" />}</button>
              </div>
              <p className={`error-msg ${errors.confirmPw ? 'show' : ''}`}>Passwords do not match.</p></div>

            <div className="terms-check">
              <input type="checkbox" id="terms" checked={terms} onChange={e => setTerms(e.target.checked)} />
              <label htmlFor="terms">I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></label>
            </div>
            <p className={`error-msg ${errors.terms ? 'show' : ''}`} style={{ marginTop: '-8px', marginBottom: '8px' }}>You must agree to the terms.</p>

            <button type="submit" className="auth-submit">Create My Account →</button>
          </form>

          <p className="auth-footer-text">Already have an account? <Link to="/login">Sign In here</Link></p>
        </div>
      </div>
    </div>
  );
}
