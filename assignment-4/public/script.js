let cart = JSON.parse(localStorage.getItem('cart')) || [];

function formatPrice(amount) {
  return 'Rs ' + amount.toLocaleString('en-US');
}

function loadProducts() {
  return fetch('/api/products').then(res => res.json());
}

function updateBadge() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById('cartBadge');
  badge.textContent = count;
  badge.hidden = count === 0;
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateBadge();
}

function addToCart(id, qty) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += qty;
  } else {
    cart.push({ id, qty });
  }
  saveCart();
}

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-add]');
  if (!btn) {
    return;
  }
  const qty = document.getElementById('qty');
  addToCart(Number(btn.dataset.add), qty ? Math.max(1, Number(qty.value) || 1) : 1);
});

updateBadge();
