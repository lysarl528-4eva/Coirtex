import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { formatPrice } from '../utils/helpers';
import PageHero from '../components/PageHero';
import { CircleCheck, Clock, XCircle, Truck, Store, Package, Calendar, ChevronDown, RefreshCw, Phone, Receipt, LogIn } from 'lucide-react';
import './Transactions.css';

const STATUS_ICONS = {
  Delivered: <CircleCheck size={14} />,
  Processing: <Clock size={14} />,
  Cancelled: <XCircle size={14} />,
  Shipped: <Truck size={14} />,
};

export default function Transactions() {
  const { addToCart, showToast } = useCart();
  const { isLoggedIn } = useAuth();
  const { orders } = useOrders();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState({});

  // Gate: must be logged in to view orders
  if (!isLoggedIn) {
    return (
      <>
        <PageHero label="Account" title="Order History" subtitle="Track your past purchases and order statuses." />
        <div className="page-content">
          <div className="empty-state">
            <div className="icon"><Package size={48} color="var(--text-light)" /></div>
            <h3>Please log in to view your orders</h3>
            <p>Sign in to access your order history and track your purchases.</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <Link to="/login" className="btn btn-primary"><LogIn size={14} /> Sign In</Link>
              <Link to="/register" className="btn btn-outline">Create Account</Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Stats computed from real user orders only
  const delivered = orders.filter(t => t.status === 'Delivered');
  const totalSpent = orders.filter(t => t.status !== 'Cancelled').reduce((s, t) => s + t.total, 0);

  const filtered = useMemo(() => {
    return filter === 'all' ? orders : orders.filter(t => t.status === filter);
  }, [filter, orders]);

  const toggleExpand = (id) => setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  const reorder = (txId) => {
    const tx = orders.find(t => t.id === txId);
    if (!tx) return;
    tx.items.forEach(item => {
      const product = PRODUCTS.find(p => p.name === item.name);
      if (product) addToCart(product.id, item.qty);
    });
    showToast('Items added to cart!');
    setTimeout(() => navigate('/cart'), 1200);
  };

  return (
    <>
      <PageHero label="Account" title="Order History" subtitle="Track your past purchases and order statuses." />

      <div className="transactions-page">
        <div className="transactions-inner">
          {/* Stats — reflects only this user's real orders */}
          <div className="tx-stats">
            <div className="tx-stat-card"><div className="val">{orders.length}</div><div className="lbl">Total Orders</div></div>
            <div className="tx-stat-card"><div className="val">{'\u20B1'}{totalSpent.toLocaleString()}</div><div className="lbl">Total Spent</div></div>
            <div className="tx-stat-card"><div className="val">{delivered.length}</div><div className="lbl">Delivered</div></div>
          </div>

          <div className="tx-toolbar">
            <div className="tx-filter-tabs">
              {[
                { key: 'all', label: 'All Orders', icon: null },
                { key: 'Delivered', label: 'Delivered', icon: <CircleCheck size={12} /> },
                { key: 'Processing', label: 'Processing', icon: <Clock size={12} /> },
                { key: 'Cancelled', label: 'Cancelled', icon: <XCircle size={12} /> },
              ].map(tab => (
                <button key={tab.key} className={`tx-filter-tab ${filter === tab.key ? 'active' : ''}`}
                  onClick={() => setFilter(tab.key)}>{tab.icon} {tab.label}</button>
              ))}
            </div>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>{filtered.length} order{filtered.length !== 1 ? 's' : ''}</span>
          </div>

          {/* Orders list — empty until user places real orders */}
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="icon"><Package size={48} color="var(--text-light)" /></div>
              <h3>You have no orders yet</h3>
              <p>{filter === 'all' ? 'Your order history will appear here after you place an order.' : 'No orders matching this filter.'}</p>
              <Link to="/products" className="btn btn-primary">Start Shopping</Link>
            </div>
          ) : (
            filtered.map(tx => (
              <div key={tx.id} className={`order-card ${expanded[tx.id] ? 'expanded' : ''}`}>
                <div className="order-header" onClick={() => toggleExpand(tx.id)}>
                  <div className="order-id-group">
                    <p className="order-id">{tx.id}</p>
                    <p className="order-date"><Calendar size={12} style={{ verticalAlign: 'middle' }} /> {tx.date}</p>
                  </div>
                  <div className="order-meta">
                    <div><p className="order-total-label">Total</p><p className="order-total-val">{formatPrice(tx.total)}</p></div>
                    <span className="order-method-badge">{tx.method === 'Delivery' ? <Truck size={12} /> : <Store size={12} />} {tx.method}</span>
                    <span className={`status-badge status-${tx.status}`}>{STATUS_ICONS[tx.status] || <Package size={14} />} {tx.status}</span>
                    <button className="expand-btn"><ChevronDown size={18} /></button>
                  </div>
                </div>
                <div className="order-body" onClick={e => e.stopPropagation()}>
                  <table className="order-items-table">
                    <thead><tr><th>Product</th><th>Unit Price</th><th>Qty</th><th style={{ textAlign: 'right' }}>Subtotal</th></tr></thead>
                    <tbody>
                      {tx.items.map((item, i) => (
                        <tr key={i}>
                          <td className="item-name-td">{item.name}</td>
                          <td>{formatPrice(item.price)}</td>
                          <td>{item.qty}</td>
                          <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--coir-brown)' }}>{formatPrice(item.price * item.qty)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="order-footer">
                    <p className="order-total-row">Order Total: <strong>{formatPrice(tx.total)}</strong></p>
                    <div className="order-actions">
                      {tx.status === 'Delivered' && <button className="btn btn-outline btn-sm" onClick={() => reorder(tx.id)}><RefreshCw size={12} /> Reorder</button>}
                      {tx.status === 'Processing' && <button className="btn btn-outline btn-sm" onClick={() => showToast('Contacting support...')}><Phone size={12} /> Contact Support</button>}
                      <button className="btn btn-ghost btn-sm" style={{ background: 'var(--sand)', color: 'var(--coir-brown)' }} onClick={() => showToast('Receipt downloaded')}><Receipt size={12} /> Receipt</button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
