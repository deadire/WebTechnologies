const form = document.querySelector('.checkout-form');
const orderMsg = document.getElementById('orderMsg');

const rules = {
  fullName: /^[A-Za-z][A-Za-z .'-]{2,}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^03\d{2}-\d{7}$/,
  address: /^.{8,}$/
};

function check(input) {
  const ok = rules[input.id] ? rules[input.id].test(input.value.trim()) : input.checkValidity();
  input.classList.toggle('is-invalid', !ok);
  return ok;
}

function goToLogin() {
  localStorage.removeItem('token');
  location.href = 'login.html';
}

if (!localStorage.getItem('token')) {
  goToLogin();
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const inputs = [...form.querySelectorAll('input, select')];
  if (!inputs.map(check).every(Boolean)) {
    return;
  }
  const res = await fetch('/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + localStorage.getItem('token')
    },
    body: JSON.stringify({ items: cart })
  });
  if (res.status === 401) {
    goToLogin();
    return;
  }
  const data = await res.json();
  if (!res.ok) {
    orderMsg.textContent = data.error;
    return;
  }
  cart = [];
  saveCart();
  form.reset();
  orderMsg.textContent = `Order #${data.orderId} placed. Total: ${formatPrice(data.total)}`;
});

form.addEventListener('focusout', e => {
  if (e.target.matches('input, select')) {
    check(e.target);
  }
});
