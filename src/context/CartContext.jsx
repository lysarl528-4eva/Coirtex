import { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { PRODUCTS } from '../data/products';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

// Per-user cart key — guests use 'guest', logged-in users use their email
function getCartKey(email) {
  return email ? `coirtex_cart_${email.toLowerCase()}` : 'coirtex_cart_guest';
}

function loadCart(email) {
  try {
    const raw = localStorage.getItem(getCartKey(email));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const { currentUser } = useAuth();
  const userEmail = currentUser?.email || null;

  // Cart state — loaded per user
  const [cart, setCart] = useState(() => loadCart(userEmail));
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  // When user logs in/out, switch to that user's cart
  useEffect(() => {
    setCart(loadCart(userEmail));
  }, [userEmail]);

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(getCartKey(userEmail), JSON.stringify(cart));
  }, [cart, userEmail]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const addToCart = useCallback((productId, qty = 1) => {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing) {
        return prev.map(item =>
          item.id === productId ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, image: product.image, qty }];
    });
    showToast(`"${product.name}" added to cart`);
  }, [showToast]);

  const removeFromCart = useCallback((productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  }, []);

  const updateQty = useCallback((productId, qty) => {
    if (qty <= 0) {
      setCart(prev => prev.filter(item => item.id !== productId));
    } else {
      setCart(prev => prev.map(item =>
        item.id === productId ? { ...item, qty } : item
      ));
    }
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const getCartTotal = useCallback(() => {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }, [cart]);

  const getCartCount = useCallback(() => {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, getCartTotal, getCartCount, toast, showToast }}>
      {children}
    </CartContext.Provider>
  );
}
