const form = document.getElementById('authForm');
const msg = document.getElementById('authMsg');

form.addEventListener('submit', async e => {
  e.preventDefault();
  const res = await fetch('/api/auth/' + form.dataset.mode, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.fromEntries(new FormData(form)))
  });
  const data = await res.json();
  if (!res.ok) {
    msg.textContent = data.error;
    return;
  }
  if (form.dataset.mode === 'login') {
    localStorage.setItem('token', data.token);
    location.href = 'index.html';
  } else {
    location.href = 'login.html';
  }
});
