function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

function updateCartCount() {
  const total = getCart().reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById('cart-count');
  if (el) el.textContent = total;
}

function addToCart(id) {
  const p = window.products.find(x => x.product_id === id);
  const cart = getCart();
  const item = cart.find(x => x.product_id === id);
  if (item) item.qty++;
  else cart.push({
    product_id: p.product_id,
    name: p.product_name,
    price: p.price,
    image: p.image,
    qty: 1
  });
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.createElement('a');
  btn.href = 'cart.html';
  btn.innerHTML = '🛒 <span id="cart-count">0</span>';
  btn.style.cssText = `
    position: fixed; bottom: 20px; right: 20px; z-index: 9999;
    background: #2e7d32; color: white; padding: 14px 20px;
    border-radius: 30px; font-size: 20px; text-decoration: none;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  `;
  document.body.appendChild(btn);
  updateCartCount();
});