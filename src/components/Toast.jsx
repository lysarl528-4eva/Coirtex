import { useCart } from '../context/CartContext';

export default function Toast() {
  const { toast } = useCart();

  return (
    <div id="toast" className={toast ? 'show' : ''}>
      {toast}
    </div>
  );
}
