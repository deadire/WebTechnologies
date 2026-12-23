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

form.addEventListener('submit', e => {
  e.preventDefault();
  const inputs = [...form.querySelectorAll('input, select')];
  if (!inputs.map(check).every(Boolean)) {
    return;
  }
  cart = [];
  saveCart();
  form.reset();
  orderMsg.textContent = 'Order placed. Thank you!';
});

form.addEventListener('focusout', e => {
  if (e.target.matches('input, select')) {
    check(e.target);
  }
});
