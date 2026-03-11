// Tab switching
function switchTab(name, el) {
  ['shop', 'orders', 'track', 'support'].forEach(t => {
    document.getElementById('tab-' + t).style.display = t === name ? 'block' : 'none';
  });
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  if (name === 'orders') loadMyOrders();
}

// Toast
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  loadUserFromStorage();
  loadProducts();
  updateCartUI();
});
