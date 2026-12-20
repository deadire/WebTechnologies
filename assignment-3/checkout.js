const form = document.querySelector('.checkout-form');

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
  const inputs = [...form.querySelectorAll('input, select')];
  if (!inputs.map(check).every(Boolean)) {
    e.preventDefault();
  }
});

form.addEventListener('focusout', e => {
  if (e.target.matches('input, select')) {
    check(e.target);
  }
});
