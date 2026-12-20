export const CART_KEY = 'zando_cart';

export const readCart = () => {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
};

export const writeCart = (items) => {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event('cart-updated'));
};

export const addItemToCart = (product, { size = null, color = null, qty = 1 } = {}) => {
  const cart = readCart();
  const key = `${product.id}-${size || 'nosize'}-${color || 'nocolor'}`;
  const idx = cart.findIndex((i) => i.key === key);

  if (idx >= 0) {
    cart[idx].qty += qty;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      originalPrice: product.originalPrice || null,
      discount: product.discount || null,
      image: product.images?.[0] || product.cardImage || '',
      isNew: !!product.isNew,
      size,
      color,
      qty,
    });
  }

  writeCart(cart);
  window.dispatchEvent(new Event('cart-item-added'));
};