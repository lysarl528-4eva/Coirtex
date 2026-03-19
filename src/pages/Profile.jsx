import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { formatPrice } from '../utils/helpers';
import PageHero from '../components/PageHero';
import { Leaf, User, Package, ShoppingCart, MapPin, Lock, LogOut, Pencil, X, Save, AlertTriangle } from 'lucide-react';
import './Profile.css';

export default function Profile() {
  const { showToast } = useCart();
  const { currentUser, isLoggedIn, logout, updateProfile } = useAuth();
  const { orders } = useOrders();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);

  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMobile, setFormMobile] = useState('');
  const [formAddress, setFormAddress] = useState('');

  // Gate: must be logged in
  if (!isLoggedIn) {
    return (
      <>
        <PageHero label="Account" title="My Profile" subtitle="Manage your account details and preferences." />
        <div className="page-content">
          <div className="empty-state">
            <div className="icon"><User size={48} color="var(--text-light)" /></div>
            <h3>Please log in to view your profile</h3>
            <p>You need to sign in or create an account to access your profile information.</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <Link to="/login" className="btn btn-primary">Sign In</Link>
              <Link to="/register" className="btn btn-outline">Create Account</Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  const avatar = currentUser.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  // Stats from real orders only
  const totalSpent = orders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);
  const recentOrders = orders.slice(0, 3);

  const startEdit = () => {
    setFormName(currentUser.name);
    setFormEmail(currentUser.email);
    setFormMobile(currentUser.mobile);
    setFormAddress(currentUser.address);
    setEditing(true);
  };

  const cancelEdit = () => setEditing(false);

  const handleSave = () => {
    updateProfile({ name: formName, email: formEmail, mobile: formMobile, address: formAddress });
    setEditing(false);
    showToast('Profile updated successfully!');
  };

  const handleLogout = () => {
    logout();
    showToast('Signed out');
    navigate('/');
  };

  return (
    <>
      <PageHero label="Account" title="My Profile" subtitle="Manage your account details and preferences." />

      <div className="profile-page">
        <div className="profile-layout">
          <aside className="profile-sidebar">
            <div className="profile-card">
              <div className="profile-banner"></div>
              <div className="profile-avatar-wrap"><div className="profile-avatar">{avatar}</div></div>
              <div className="profile-card-body">
                <h3 className="profile-name">{currentUser.name}</h3>
                <p className="profile-email">{currentUser.email}</p>
                <div className="profile-badge"><Leaf size={12} /> Eco Member since {currentUser.memberSince}</div>
                {/* Stats reflect real user orders only */}
                <div className="profile-stat-row">
                  <div className="profile-stat"><strong>{orders.length}</strong><span>Orders</span></div>
                  <div className="profile-stat"><strong>{'\u20B1'}{totalSpent.toLocaleString()}</strong><span>Spent</span></div>
                </div>
                <nav className="profile-nav">
                  <Link to="/profile" className="profile-nav-item active"><User size={16} /> My Profile</Link>
                  <Link to="/transactions" className="profile-nav-item"><Package size={16} /> Order History</Link>
                  <Link to="/cart" className="profile-nav-item"><ShoppingCart size={16} /> My Cart</Link>
                  <a href="#" className="profile-nav-item"><MapPin size={16} /> Addresses</a>
                  <a href="#" className="profile-nav-item"><Lock size={16} /> Security</a>
                  <hr style={{ margin: '6px 0', border: 'none', borderTop: '1px solid var(--border)' }} />
                  <button className="profile-nav-item danger" onClick={handleLogout}><LogOut size={16} /> Sign Out</button>
                </nav>
              </div>
            </div>
          </aside>

          <div className="profile-content-area">
            {/* Personal Info */}
            <div className="profile-panel">
              <div className="panel-head">
                <div><span className="section-label">Account</span><h3>Personal Information</h3></div>
                <button className="edit-btn" onClick={editing ? cancelEdit : startEdit}>
                  {editing ? <><X size={14} /> Cancel</> : <><Pencil size={14} /> Edit</>}
                </button>
              </div>
              <div className={`panel-body ${editing ? 'editing' : ''}`}>
                <div className="info-grid">
                  <div className="info-field"><label>Full Name</label><p>{currentUser.name}</p><input type="text" value={formName} onChange={e => setFormName(e.target.value)} /></div>
                  <div className="info-field"><label>Email Address</label><p>{currentUser.email}</p><input type="email" value={formEmail} onChange={e => setFormEmail(e.target.value)} /></div>
                  <div className="info-field"><label>Mobile Number</label><p>{currentUser.mobile}</p><input type="tel" value={formMobile} onChange={e => setFormMobile(e.target.value)} /></div>
                  <div className="info-field"><label>Member Since</label><p>{currentUser.memberSince}</p><input type="text" value={currentUser.memberSince} disabled style={{ opacity: 0.6 }} /></div>
                  <div className="info-field full"><label>Delivery Address</label><p>{currentUser.address}</p><input type="text" value={formAddress} onChange={e => setFormAddress(e.target.value)} /></div>
                </div>
                <button className="save-btn" onClick={handleSave}><Save size={14} /> Save Changes</button>
              </div>
            </div>

            {/* Recent Orders — empty until user places real orders */}
            <div className="profile-panel">
              <div className="panel-head">
                <div><span className="section-label">History</span><h3>Recent Orders</h3></div>
                <Link to="/transactions" className="edit-btn" style={{ textDecoration: 'none' }}>View All →</Link>
              </div>
              <div className="panel-body">
                {recentOrders.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                    You have no orders yet. <Link to="/products" style={{ color: 'var(--coir-brown)', fontWeight: 600 }}>Start shopping</Link>
                  </div>
                ) : (
                  recentOrders.map(tx => (
                    <div className="recent-order-row" key={tx.id}>
                      <div><p className="recent-order-id">{tx.id}</p><p className="recent-order-date">{tx.date} · {tx.items.length} item{tx.items.length !== 1 ? 's' : ''}</p></div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span className="recent-order-total">{formatPrice(tx.total)}</span>
                        <span className={`status-badge status-${tx.status}`} style={{ fontSize: '0.72rem', padding: '3px 10px' }}>{tx.status}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Preferences */}
            <div className="profile-panel">
              <div className="panel-head"><div><span className="section-label">Settings</span><h3>Notifications & Preferences</h3></div></div>
              <div className="panel-body">
                {[
                  { label: 'Order Updates via Email', sub: 'Receive shipping and delivery notifications', defaultChecked: true },
                  { label: 'Promotional Offers', sub: 'Get notified about sales and new products', defaultChecked: true },
                  { label: 'SMS Notifications', sub: 'Receive text messages for order status', defaultChecked: false },
                  { label: 'Eco Tips Newsletter', sub: 'Monthly sustainability tips and coir care guides', defaultChecked: true },
                ].map((pref, i) => (
                  <div className="pref-item" key={i}>
                    <div className="pref-info"><strong>{pref.label}</strong><small>{pref.sub}</small></div>
                    <label className="toggle-switch"><input type="checkbox" defaultChecked={pref.defaultChecked} /><span className="toggle-slider"></span></label>
                  </div>
                ))}
              </div>
            </div>

            {/* Danger Zone */}
            <div className="profile-panel">
              <div className="panel-head" style={{ background: 'rgba(220,53,69,0.05)' }}>
                <div><span className="section-label" style={{ color: '#dc3545' }}>Danger Zone</span><h3 style={{ color: '#dc3545' }}>Account Actions</h3></div>
              </div>
              <div className="panel-body" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button className="btn btn-outline" style={{ color: '#dc3545', borderColor: '#dc3545' }} onClick={handleLogout}><LogOut size={14} /> Sign Out</button>
                <button className="btn btn-outline" style={{ color: '#dc3545', borderColor: '#dc3545' }} onClick={() => showToast('Account deactivation not available in demo.')}><AlertTriangle size={14} /> Deactivate Account</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
