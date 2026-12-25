const WISHLIST_KEY = 'hc_wishlist';

export function getProductKey(product) {
  return String(product?._id || product?.id || '');
}

export function loadWishlist() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function isInWishlist(product) {
  const key = getProductKey(product);
  if (!key) return false;
  return loadWishlist().some((item) => getProductKey(item) === key);
}

export function toggleWishlist(product) {
  const key = getProductKey(product);
  if (!key) return false;
  const list = loadWishlist();
  const exists = list.some((item) => getProductKey(item) === key);
  const next = exists
    ? list.filter((item) => getProductKey(item) !== key)
    : [product, ...list];

  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event('hc_wishlist_updated'));
    window.dispatchEvent(
      new CustomEvent('hc_toast', {
        detail: {
          message: exists
            ? `Removed from saved items`
            : `Saved ${product.product_title || product.title}`,
          type: exists ? 'info' : 'success',
        },
      })
    );
  } catch (err) {
    console.warn('Unable to update wishlist:', err);
  }

  return !exists;
}
