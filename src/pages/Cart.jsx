import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import { formatPrice } from '../utils/helpers';
import ProductCard from '../components/ProductCard';
import PageHero from '../components/PageHero';
import { ShoppingCart, Minus, Plus } from 'lucide-react';
import placeholderThumb from '../assets/images/placeholder-thumb.jpg';
import './Cart.css';

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, getCartTotal, showToast } = useCart();
  const navigate = useNavigate();
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoCode, setPromoCode] = useState('');

  const SHIPPING = 80;

  const subtotal = getCartTotal();
  const discount = promoApplied ? Math.round(subtotal * 0.10) : 0;
  const shipping = cart.length > 0 ? SHIPPING : 0;
  const total = subtotal - discount + shipping;

  const cartIds = new Set(cart.map(i => i.id));
  const related = PRODUCTS.filter(p => !cartIds.has(p.id)).slice(0, 4);

  const handleClear = () => {
    if (window.confirm('Remove all items from cart?')) {
      clearCart();
      showToast('Cart cleared');
    }
  };

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'COIR10') {
      setPromoApplied(true);
      showToast('Promo code applied! 10% off');
    } else {
      showToast('Invalid promo code');
    }
  };

  return (
    <>
      <PageHero label="Shopping Cart" title="My Cart" subtitle="Review your items before checking out." />

      <div className="cart-page">
        <div className="cart-layout">
          <div className="cart-items-panel">
            <div className="cart-panel-header">
              <h2>Cart Items <span style={{ color: 'var(--text-light)', fontSize: '0.9rem', fontFamily: "'DM Sans'" }}>({cart.length} item{cart.length !== 1 ? 's' : ''})</span></h2>
              <button className="clear-cart-btn" onClick={handleClear}>Clear All</button>
            </div>
            <div>
              {cart.length === 0 ? (
                <div className="empty-state">
                  <div className="icon"><ShoppingCart size={48} color="var(--text-light)" /></div>
                  <h3>Your cart is empty</h3>
                  <p>Looks like you haven't added any products yet.</p>
                  <Link to="/products" className="btn btn-primary">Start Shopping</Link>
                </div>
              ) : (
                cart.map(item => (
                  <div className="cart-item" key={item.id}>
                    <img className="cart-item-img" src={item.image} alt={item.name} onError={e => { e.target.src = placeholderThumb; }} />
                    <div className="cart-item-info">
                      <p className="cart-item-name">{item.name}</p>
                      <p className="cart-item-unit">{formatPrice(item.price)} / pc</p>
                      <div className="qty-control">
                        <button className="qty-btn" onClick={() => updateQty(item.id, item.qty - 1)}><Minus size={14} /></button>
                        <input className="qty-val" type="number" value={item.qty} min="1"
                          onChange={e => {
                            const v = parseInt(e.target.value);
                            if (!isNaN(v) && v > 0) updateQty(item.id, v);
                            else if (!isNaN(v) && v <= 0) removeFromCart(item.id);
                          }}
                        />
                        <button className="qty-btn" onClick={() => updateQty(item.id, item.qty + 1)}><Plus size={14} /></button>
                      </div>
                    </div>
                    <div className="cart-item-right">
                      <p className="cart-item-price">{formatPrice(item.price * item.qty)}</p>
                      <button className="remove-btn" onClick={() => { removeFromCart(item.id); showToast('Item removed from cart'); }}>Remove</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="order-summary">
            <div className="summary-header">
              <span className="section-label">Summary</span>
              <h2>Order Summary</h2>
            </div>
            <div className="summary-body">
              <div className="summary-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="summary-row"><span>Shipping</span><span>{cart.length > 0 ? formatPrice(SHIPPING) : '\u20B10.00'}</span></div>
              {promoApplied && discount > 0 && (
                <div className="summary-row" style={{ color: '#28a745' }}><span>Discount (COIR10)</span><span>-{formatPrice(discount)}</span></div>
              )}
              <div className="summary-row total"><span>Total</span><span>{formatPrice(total)}</span></div>

              <div className="promo-row">
                <input type="text" placeholder="Promo code (COIR10)" value={promoCode} onChange={e => setPromoCode(e.target.value)} />
                <button onClick={applyPromo}>Apply</button>
              </div>

              <button className="checkout-btn" onClick={() => {
                if (cart.length === 0) { showToast('Your cart is empty!'); return; }
                navigate('/checkout');
              }}>Proceed to Checkout →</button>
              <p className="continue-link"><Link to="/products">← Continue Shopping</Link></p>
            </div>
          </div>
        </div>

        {cart.length > 0 && (
          <div className="related-section">
            <span className="section-label">You Might Also Like</span>
            <h2>Recommended Products</h2>
            <div className="related-grid">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
