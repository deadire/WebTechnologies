const cartBody = document.getElementById('cartBody');
const cartSection = document.getElementById('cartSection');
const cartEmpty = document.getElementById('cartEmpty');
const cartTotal = document.getElementById('cartTotal');
let products = [];

function render() {
  const rows = cart.map(item => ({ ...products.find(p => p.id === item.id), qty: item.qty }));

  cartBody.innerHTML = rows.map(r => `
    <tr>
      <td>${r.name}</td>
      <td>${formatPrice(r.price)}</td>
      <td><input type="number" class="form-control" style="width: 5rem" min="1" value="${r.qty}" data-id="${r.id}" aria-label="Quantity"></td>
      <td>${formatPrice(r.price * r.qty)}</td>
      <td><button type="button" class="btn btn-sm btn-outline-danger" data-remove="${r.id}">Remove</button></td>
    </tr>`).join('');

  cartTotal.textContent = formatPrice(rows.reduce((sum, r) => sum + r.price * r.qty, 0));
  cartSection.hidden = rows.length === 0;
  cartEmpty.hidden = rows.length > 0;
}

cartBody.addEventListener('change', e => {
  const item = cart.find(i => i.id === Number(e.target.dataset.id));
  item.qty = Math.max(1, Number(e.target.value) || 1);
  saveCart();
  render();
});

cartBody.addEventListener('click', e => {
  const btn = e.target.closest('[data-remove]');
  if (!btn) {
    return;
  }
  cart = cart.filter(i => i.id !== Number(btn.dataset.remove));
  saveCart();
  render();
});

async function init() {
  try {
    products = await loadProducts();
    render();
  } catch (error) {
    cartEmpty.textContent = 'Could not load your cart. Please try again later.';
    cartEmpty.hidden = false;
  }
}

init();
