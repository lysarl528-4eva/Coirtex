import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useAuth } from './AuthContext';

const OrderContext = createContext();

export function useOrders() {
  return useContext(OrderContext);
}

// Build a per-user localStorage key for orders
function getStorageKey(email) {
  return email ? `coirtex_orders_${email.toLowerCase()}` : null;
}

function loadOrders(email) {
  const key = getStorageKey(email);
  if (!key) return [];
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function OrderProvider({ children }) {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);

  // Reload orders whenever the logged-in user changes
  useEffect(() => {
    if (currentUser) {
      setOrders(loadOrders(currentUser.email));
    } else {
      // Guest — no orders
      setOrders([]);
    }
  }, [currentUser]);

  // Persist orders to localStorage whenever they change
  useEffect(() => {
    if (currentUser) {
      const key = getStorageKey(currentUser.email);
      if (key) localStorage.setItem(key, JSON.stringify(orders));
    }
  }, [orders, currentUser]);

  // Place a new order — called from Checkout after successful purchase
  const placeOrder = useCallback((orderData) => {
    // orderData = { id, items, total, method }
    const now = new Date();
    const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const newOrder = {
      id: orderData.id,
      date: `${monthNames[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`,
      items: orderData.items,
      total: orderData.total,
      status: 'Processing',
      method: orderData.method,
    };

    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  }, []);

  return (
    <OrderContext.Provider value={{ orders, placeOrder }}>
      {children}
    </OrderContext.Provider>
  );
}
