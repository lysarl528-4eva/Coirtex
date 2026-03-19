import { useCart } from '../context/CartContext';
import { formatPrice, getBadgeLabel, getBadgeClass } from '../utils/helpers';
import { ShoppingCart } from 'lucide-react';
import placeholderProduct from '../assets/images/placeholder-product.jpg';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const tag = product.tags[0];

  return (
    <div className="product-card fade-up">
      <div className="img-wrap">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => { e.target.src = placeholderProduct; }}
        />
        <span className={`badge ${getBadgeClass(tag)} product-badge`}>{getBadgeLabel(tag)}</span>
      </div>
      <div className="product-body">
        <p className="product-name">{product.name}</p>
        <p className="product-desc">{product.description}</p>
        <div className="product-footer">
          <div className="product-price">{formatPrice(product.price)} <span>/pc</span></div>
          <button className="add-cart-btn" onClick={() => addToCart(product.id)}>
            <ShoppingCart size={14} /> Add
          </button>
        </div>
      </div>
    </div>
  );
}
