import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { formatPrice } from '../utils/helpers';
import PageHero from '../components/PageHero';
import { Truck, Store, MapPin, Banknote, Leaf, Check, CircleCheck, LogIn } from 'lucide-react';
import placeholderThumb from '../assets/images/placeholder-thumb.jpg';
import gcashImg from '../assets/images/gcash.png';
import mayaImg from '../assets/images/maya.png';
import bdoBpiImg from '../assets/images/bdo-bpi.png';
import './Checkout.css';

export default function Checkout() {
  const { cart, getCartTotal, clearCart, showToast } = useCart();
  const { currentUser, isLoggedIn } = useAuth();
  const { placeOrder: saveOrder } = useOrders();
  const SHIPPING = 80;

  const [receiveMethod, setReceiveMethod] = useState('delivery');
  const [payMethod, setPayMethod] = useState('cod');
  const [modalOpen, setModalOpen] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Payment detail fields — cleared when switching payment method
  const [gcashNumber, setGcashNumber] = useState('');
  const [mayaNumber, setMayaNumber] = useState('');
  const [bankName, setBankName] = useState('');
  const [bankAccountName, setBankAccountName] = useState('');
  const [bankAccountNumber, setBankAccountNumber] = useState('');

  // Tracks which payment fields have been flagged as invalid
  const [payErrors, setPayErrors] = useState({});

  // Gate: must be logged in to checkout
  if (!isLoggedIn) {
    return (
      <>
        <PageHero label="Checkout" title="Complete Your Order" subtitle="You're just a few steps away from your eco-friendly goodies!" />
        <div className="page-content">
          <div className="empty-state">
            <div className="icon"><LogIn size={48} color="var(--text-light)" /></div>
            <h3>Please log in to checkout</h3>
            <p>You need to sign in before you can place an order.</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <Link to="/login" className="btn btn-primary">Sign In</Link>
              <Link to="/register" className="btn btn-outline">Create Account</Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  const subtotal = getCartTotal();
  const shipping = cart.length > 0 && receiveMethod !== 'pickup' ? SHIPPING : 0;
  const total = subtotal + shipping;

  // Validate payment fields based on selected method — returns true if valid
  const validatePayment = () => {
    const errs = {};

    if (payMethod === 'gcash') {
      // GCash requires a valid PH mobile number
      const cleaned = gcashNumber.replace(/\s/g, '');
      if (!cleaned || !/^(09|\+639)\d{9}$/.test(cleaned)) {
        errs.gcashNumber = 'Please enter a valid GCash number (e.g. 09XX XXX XXXX).';
      }
    }

    if (payMethod === 'maya') {
      // Maya requires a valid PH mobile number
      const cleaned = mayaNumber.replace(/\s/g, '');
      if (!cleaned || !/^(09|\+639)\d{9}$/.test(cleaned)) {
        errs.mayaNumber = 'Please enter a valid Maya number (e.g. 09XX XXX XXXX).';
      }
    }

    if (payMethod === 'bank') {
      // Bank transfer requires all three fields
      if (!bankName.trim()) errs.bankName = 'Please select or enter a bank name.';
      if (!bankAccountName.trim()) errs.bankAccountName = 'Please enter the account holder name.';
      if (!bankAccountNumber.trim()) errs.bankAccountNumber = 'Please enter the account number.';
    }

    setPayErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) { showToast('Your cart is empty!'); return; }

    // Validate payment details before proceeding
    if (!validatePayment()) {
      showToast('Please complete the payment details.');
      return;
    }

    const id = 'ORD-2025-' + String(Math.floor(Math.random() * 900) + 100).padStart(4, '0');

    saveOrder({
      id,
      items: cart.map(item => ({ name: item.name, qty: item.qty, price: item.price })),
      total,
      method: receiveMethod === 'pickup' ? 'Pickup' : 'Delivery',
    });

    setOrderId(id);
    setModalOpen(true);
    clearCart();
  };

  // When switching payment method, clear errors so stale validation doesn't show
  const selectPayMethod = (value) => {
    setPayMethod(value);
    setPayErrors({});
  };

  const selectOption = (group, value) => {
    if (group === 'receive') setReceiveMethod(value);
    if (group === 'pay') selectPayMethod(value);
  };

  return (
    <>
      <PageHero label="Checkout" title="Complete Your Order" subtitle="You're just a few steps away from your eco-friendly goodies!" />

      <div className="checkout-steps" style={{ marginTop: '32px' }}>
        <div className="step done"><div className="step-num"><Check size={12} /></div> Cart</div>
        <div className="step active"><div className="step-num">2</div> Checkout</div>
        <div className="step"><div className="step-num">3</div> Confirmation</div>
      </div>

      <div className="checkout-page">
        <div className="checkout-layout">
          <div>
            {/* Contact Info */}
            <div className="checkout-section">
              <div className="section-head"><div className="section-num">1</div><h3>Contact Information</h3></div>
              <div className="section-body">
                <div className="form-row">
                  <div className="form-group"><label>Full Name</label><input type="text" defaultValue={currentUser.name} placeholder="Your full name" /></div>
                  <div className="form-group"><label>Mobile Number</label><input type="tel" defaultValue={currentUser.mobile} placeholder="+63 9XX..." /></div>
                </div>
                <div className="form-group"><label>Email Address</label><input type="email" defaultValue={currentUser.email} /></div>
              </div>
            </div>

            {/* Receiving Method */}
            <div className="checkout-section">
              <div className="section-head"><div className="section-num">2</div><h3>Receiving Method</h3></div>
              <div className="section-body">
                <div className="option-grid">
                  <label className={`option-card ${receiveMethod === 'delivery' ? 'selected' : ''}`} onClick={() => selectOption('receive', 'delivery')}>
                    <input type="radio" name="receive" value="delivery" checked={receiveMethod === 'delivery'} readOnly />
                    <span className="option-icon"><Truck size={24} color="var(--coir-brown)" /></span>
                    <div className="option-label"><strong>Home Delivery</strong><small>{'\u20B1'}80 — 3-5 business days</small></div>
                  </label>
                  <label className={`option-card ${receiveMethod === 'pickup' ? 'selected' : ''}`} onClick={() => selectOption('receive', 'pickup')}>
                    <input type="radio" name="receive" value="pickup" checked={receiveMethod === 'pickup'} readOnly />
                    <span className="option-icon"><Store size={24} color="var(--coir-brown)" /></span>
                    <div className="option-label"><strong>Store Pickup</strong><small>Free — Ready in 1-2 days</small></div>
                  </label>
                </div>
                {receiveMethod === 'delivery' && (
                  <div style={{ marginTop: '20px' }}>
                    <div className="form-group"><label>Delivery Address</label><input type="text" defaultValue={currentUser.address} /></div>
                    <div className="form-row">
                      <div className="form-group"><label>City / Municipality</label><input type="text" placeholder="Your city" /></div>
                      <div className="form-group"><label>Province</label><input type="text" placeholder="Your province" /></div>
                    </div>
                    <div className="form-group"><label>Delivery Notes (Optional)</label><input type="text" placeholder="e.g. Leave at the gate, call upon arrival..." /></div>
                  </div>
                )}
                {receiveMethod === 'pickup' && (
                  <div style={{ marginTop: '20px' }}>
                    <div style={{ background: 'var(--leaf-pale)', borderRadius: 'var(--radius-sm)', padding: '16px', fontSize: '0.9rem', color: 'var(--leaf-green)' }}>
                      <MapPin size={14} style={{ verticalAlign: 'middle' }} /> <strong>Pickup Location:</strong><br />
                      Coirtex PH Store — 45 Coir Street, Barangay Wawa, Batangas City 4200<br />
                      <small>Mon-Sat: 8AM-6PM | Tel: (043) 123-4567</small>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Method */}
            <div className="checkout-section">
              <div className="section-head"><div className="section-num">3</div><h3>Payment Method</h3></div>
              <div className="section-body">
                <div className="option-grid">
                  {[
                    { val: 'cod', icon: <Banknote size={24} color="var(--coir-brown)" />, label: 'Cash on Delivery', sub: 'Pay when you receive' },
                    { val: 'gcash', img: gcashImg, label: 'GCash', sub: 'Instant digital payment' },
                    { val: 'maya', img: mayaImg, label: 'Maya', sub: 'e-Wallet payment' },
                    { val: 'bank', img: bdoBpiImg, label: 'Bank Transfer', sub: 'BDO / BPI / UnionBank' },
                  ].map(opt => (
                    <label key={opt.val} className={`option-card ${payMethod === opt.val ? 'selected' : ''}`} onClick={() => selectOption('pay', opt.val)}>
                      <input type="radio" name="pay" value={opt.val} checked={payMethod === opt.val} readOnly />
                      <span className="option-icon">
                        {opt.img ? <img src={opt.img} alt={opt.label} style={{ width: '28px', height: '28px', objectFit: 'contain' }} /> : opt.icon}
                      </span>
                      <div className="option-label"><strong>{opt.label}</strong><small>{opt.sub}</small></div>
                    </label>
                  ))}
                </div>

                {/* GCash — requires mobile number */}
                {payMethod === 'gcash' && (
                  <div style={{ marginTop: '16px' }}>
                    <div className="form-group">
                      <label>GCash Number <span style={{ color: '#dc3545' }}>*</span></label>
                      <input
                        type="tel"
                        placeholder="09XX XXX XXXX"
                        value={gcashNumber}
                        onChange={e => { setGcashNumber(e.target.value); setPayErrors(prev => ({ ...prev, gcashNumber: '' })); }}
                        className={payErrors.gcashNumber ? 'error' : ''}
                      />
                      {payErrors.gcashNumber && <p className="error-msg show">{payErrors.gcashNumber}</p>}
                    </div>
                  </div>
                )}

                {/* Maya — requires mobile number */}
                {payMethod === 'maya' && (
                  <div style={{ marginTop: '16px' }}>
                    <div className="form-group">
                      <label>Maya Number <span style={{ color: '#dc3545' }}>*</span></label>
                      <input
                        type="tel"
                        placeholder="09XX XXX XXXX"
                        value={mayaNumber}
                        onChange={e => { setMayaNumber(e.target.value); setPayErrors(prev => ({ ...prev, mayaNumber: '' })); }}
                        className={payErrors.mayaNumber ? 'error' : ''}
                      />
                      {payErrors.mayaNumber && <p className="error-msg show">{payErrors.mayaNumber}</p>}
                    </div>
                  </div>
                )}

                {/* Bank Transfer — requires bank name, account name, account number */}
                {payMethod === 'bank' && (
                  <div style={{ marginTop: '16px' }}>
                    <div className="form-group">
                      <label>Bank Name <span style={{ color: '#dc3545' }}>*</span></label>
                      <select
                        value={bankName}
                        onChange={e => { setBankName(e.target.value); setPayErrors(prev => ({ ...prev, bankName: '' })); }}
                        className={payErrors.bankName ? 'error' : ''}
                        style={{ width: '100%', padding: '12px 16px', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-sm)', fontFamily: "'DM Sans', sans-serif", fontSize: '0.95rem', color: bankName ? 'var(--text-dark)' : 'var(--text-light)', background: 'var(--white)', outline: 'none' }}
                      >
                        <option value="">Select a bank</option>
                        <option value="BDO">BDO Unibank</option>
                        <option value="BPI">Bank of the Philippine Islands (BPI)</option>
                        <option value="UnionBank">UnionBank of the Philippines</option>
                        <option value="Metrobank">Metropolitan Bank (Metrobank)</option>
                        <option value="LandBank">Land Bank of the Philippines</option>
                      </select>
                      {payErrors.bankName && <p className="error-msg show">{payErrors.bankName}</p>}
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Account Holder Name <span style={{ color: '#dc3545' }}>*</span></label>
                        <input
                          type="text"
                          placeholder="Full name on bank account"
                          value={bankAccountName}
                          onChange={e => { setBankAccountName(e.target.value); setPayErrors(prev => ({ ...prev, bankAccountName: '' })); }}
                          className={payErrors.bankAccountName ? 'error' : ''}
                        />
                        {payErrors.bankAccountName && <p className="error-msg show">{payErrors.bankAccountName}</p>}
                      </div>
                      <div className="form-group">
                        <label>Account Number <span style={{ color: '#dc3545' }}>*</span></label>
                        <input
                          type="text"
                          placeholder="e.g. 1234-5678-9012"
                          value={bankAccountNumber}
                          onChange={e => { setBankAccountNumber(e.target.value); setPayErrors(prev => ({ ...prev, bankAccountNumber: '' })); }}
                          className={payErrors.bankAccountNumber ? 'error' : ''}
                        />
                        {payErrors.bankAccountNumber && <p className="error-msg show">{payErrors.bankAccountNumber}</p>}
                      </div>
                    </div>
                  </div>
                )}

                {/* COD needs no extra fields */}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="order-summary-panel">
            <div className="summary-header"><span className="section-label">Your Order</span><h3>Order Summary</h3></div>
            <div className="summary-body">
              {cart.length === 0 ? (
                <p style={{ color: 'var(--text-light)', fontSize: '0.88rem', textAlign: 'center', padding: '12px' }}>Your cart is empty.</p>
              ) : (
                cart.map(item => (
                  <div className="summary-item" key={item.id}>
                    <img src={item.image} alt={item.name} onError={e => { e.target.src = placeholderThumb; }} />
                    <div className="summary-item-info"><p className="summary-item-name">{item.name}</p><p className="summary-item-qty">Qty: {item.qty}</p></div>
                    <span className="summary-item-price">{formatPrice(item.price * item.qty)}</span>
                  </div>
                ))
              )}
              <div className="summary-divider"></div>
              <div className="summary-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="summary-row"><span>Shipping</span><span>{receiveMethod === 'pickup' ? 'Free' : formatPrice(shipping)}</span></div>
              <div className="summary-row total"><span>Total</span><span>{formatPrice(total)}</span></div>
              <button className="place-order-btn" onClick={handlePlaceOrder}><Leaf size={16} /> Place Order</button>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <div className={`modal-overlay ${modalOpen ? 'open' : ''}`}>
        <div className="modal">
          <div className="modal-icon"><CircleCheck size={64} color="var(--leaf-green)" /></div>
          <h2>Order Placed!</h2>
          <p>Thank you for your purchase. Your eco-friendly coir products are on their way!</p>
          <div className="modal-order-id">{orderId}</div>
          <Link to="/transactions" className="btn btn-green btn-lg" style={{ width: '100%', justifyContent: 'center', marginBottom: '12px' }}>View My Orders</Link>
          <Link to="/" className="btn btn-outline btn-sm" style={{ width: '100%', justifyContent: 'center' }}>Back to Home</Link>
        </div>
      </div>
    </>
  );
}
