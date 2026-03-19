export function formatPrice(p) {
  return '\u20B1' + p.toLocaleString('en-PH', { minimumFractionDigits: 2 });
}

export function getBadgeLabel(tag) {
  const map = { bestseller: 'Best Seller', new: 'New', trending: 'Trending' };
  return map[tag] || tag;
}

export function getBadgeClass(tag) {
  const map = { bestseller: 'badge-brown', new: 'badge-green', trending: 'badge-orange' };
  return map[tag] || 'badge-brown';
}
