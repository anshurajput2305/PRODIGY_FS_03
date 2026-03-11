// Auth state
let currentUser = null;

function loadUserFromStorage() {
  const stored = localStorage.getItem('user');
  if (stored) {
    currentUser = JSON.parse(stored);
    updateAuthUI();
  }
}

function updateAuthUI() {
  const authBtns = document.getElementById('authButtons');
  const userMenu = document.getElementById('userMenu');
  const greeting = document.getElementById('userGreeting');
  if (currentUser) {
    authBtns.style.display = 'none';
    userMenu.style.display = 'flex';
    greeting.textContent   = 'Hi, ' + currentUser.name.split(' ')[0] + ' 👋';
  } else {
    authBtns.style.display = 'flex';
    userMenu.style.display = 'none';
  }
}

async function loginUser() {
  const email    = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const errEl    = document.getElementById('loginError');
  errEl.textContent = '';
  try {
    const user = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', user.token);
    localStorage.setItem('user', JSON.stringify(user));
    currentUser = user;
    updateAuthUI();
    document.getElementById('loginModal').classList.remove('show');
    showToast('Welcome back, ' + user.name.split(' ')[0] + '! 👋');
    if (user.role === 'admin') showToast('Admin detected — visit /admin for dashboard');
  } catch (err) {
    errEl.textContent = err.message;
  }
}

async function registerUser() {
  const name     = document.getElementById('regName').value.trim();
  const email    = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const errEl    = document.getElementById('regError');
  errEl.textContent = '';
  try {
    const user = await api.post('/auth/register', { name, email, password });
    localStorage.setItem('token', user.token);
    localStorage.setItem('user', JSON.stringify(user));
    currentUser = user;
    updateAuthUI();
    document.getElementById('registerModal').classList.remove('show');
    showToast('Account created! Welcome, ' + user.name.split(' ')[0] + ' 🎉');
  } catch (err) {
    errEl.textContent = err.message;
  }
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  currentUser = null;
  updateAuthUI();
  showToast('Logged out successfully');
}

function openModal(id) {
  document.getElementById(id).classList.add('show');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('show');
}
