// ─────────────────────────────────────────
// ADMIN GUARD
// ─────────────────────────────────────────
const adminUser = JSON.parse(localStorage.getItem('tz_user') || 'null');
if (!adminUser?.isAdmin) {
  alert('Admin access only. Please login as admin.');
  location.href = '/';
}

function getCurrentUser() { return adminUser; }

let editingProductId = null;

// ─────────────────────────────────────────
// TABS
// ─────────────────────────────────────────
function adminTab(name, el) {
  ['dashboard','products','orders','users'].forEach(t => {
    document.getElementById('atab-' + t).style.display = t === name ? 'block' : 'none';
  });
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');

  if (name === 'dashboard') loadStats();
  if (name === 'products')  loadAdminProducts();
  if (name === 'orders')    loadAdminOrders();
  if (name === 'users')     loadAdminUsers();
}

// ─────────────────────────────────────────
// DASHBOARD
// ─────────────────────────────────────────
async function loadStats() {
  try {
    const s = await API.adminStats();
    document.getElementById('s-products').textContent = s.totalProducts;
    document.getElementById('s-orders').textContent   = s.totalOrders;
    document.getElementById('s-users').textContent    = s.totalUsers;
    document.getElementById('s-revenue').textContent  = `₹${s.totalRevenue.toLocaleString('en-IN')}`;
  } catch (err) { showToast('Failed to load stats'); }
}

// ─────────────────────────────────────────
// PRODUCTS
// ─────────────────────────────────────────
async function loadAdminProducts() {
  try {
    const products = await API.adminProducts();
    document.getElementById('productsBody').innerHTML = products.map(p => `
      <tr>
        <td><img src="${p.image}" alt="${p.name}" style="width:48px;height:48px;object-fit:cover;border-radius:6px"/></td>
        <td><strong>${p.name}</strong><br/><span style="font-size:12px;color:var(--gray)">${p.brand}</span></td>
        <td>${p.category}</td>
        <td>₹${p.price.toLocaleString('en-IN')}</td>
        <td>${p.stock}</td>
        <td>
          <button class="tbl-btn edit" onclick="editProduct(${JSON.stringify(p).replace(/"/g,'&quot;')})">Edit</button>
          <button class="tbl-btn delete" onclick="deleteProduct('${p._id}')">Delete</button>
        </td>
      </tr>`).join('');
  } catch (err) { showToast('Failed to load products'); }
}

function openProductForm(product = null) {
  editingProductId = product?._id || null;
  document.getElementById('formTitle').textContent = product ? 'Edit Product' : 'Add Product';
  document.getElementById('f-name').value        = product?.name || '';
  document.getElementById('f-brand').value       = product?.brand || '';
  document.getElementById('f-category').value    = product?.category || 'phones';
  document.getElementById('f-badge').value       = product?.badge || '';
  document.getElementById('f-price').value       = product?.price || '';
  document.getElementById('f-oldPrice').value    = product?.oldPrice || '';
  document.getElementById('f-image').value       = product?.image || '';
  document.getElementById('f-description').value = product?.description || '';
  document.getElementById('f-colors').value      = product?.colors?.join(', ') || '';
  document.getElementById('f-storage').value     = product?.storage?.join(', ') || '';
  document.getElementById('f-stock').value       = product?.stock || 10;
  document.getElementById('productFormModal').classList.add('show');
}

function editProduct(p) { openProductForm(p); }
function closeProductForm() { document.getElementById('productFormModal').classList.remove('show'); }

document.getElementById('productForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errEl = document.getElementById('productFormErr');
  errEl.textContent = '';

  const data = {
    name:        document.getElementById('f-name').value,
    brand:       document.getElementById('f-brand').value,
    category:    document.getElementById('f-category').value,
    badge:       document.getElementById('f-badge').value || null,
    price:       Number(document.getElementById('f-price').value),
    oldPrice:    Number(document.getElementById('f-oldPrice').value) || null,
    image:       document.getElementById('f-image').value,
    description: document.getElementById('f-description').value,
    colors:      document.getElementById('f-colors').value.split(',').map(s => s.trim()).filter(Boolean),
    storage:     document.getElementById('f-storage').value.split(',').map(s => s.trim()).filter(Boolean),
    stock:       Number(document.getElementById('f-stock').value),
  };

  try {
    if (editingProductId) {
      await API.adminUpdateProduct(editingProductId, data);
      showToast('Product updated ✅');
    } else {
      await API.adminAddProduct(data);
      showToast('Product added ✅');
    }
    closeProductForm();
    loadAdminProducts();
  } catch (err) {
    errEl.textContent = err.message;
  }
});

async function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;
  try {
    await API.adminDeleteProduct(id);
    showToast('Product deleted');
    loadAdminProducts();
  } catch (err) { showToast('Delete failed'); }
}

// ─────────────────────────────────────────
// ORDERS
// ─────────────────────────────────────────
const statusOptions = ['Confirmed','Packed','Shipped','Out for Delivery','Delivered','Cancelled'];

async function loadAdminOrders() {
  try {
    const orders = await API.adminOrders();
    document.getElementById('ordersBody').innerHTML = orders.map(o => `
      <tr>
        <td><strong>#${o._id.slice(-6).toUpperCase()}</strong></td>
        <td>${o.user?.name || 'N/A'}<br/><span style="font-size:11px;color:var(--gray)">${o.user?.email || ''}</span></td>
        <td>₹${o.totalAmount.toLocaleString('en-IN')}</td>
        <td><span class="status-badge status-${o.status.toLowerCase().replace(/ /g,'-')}">${o.status}</span></td>
        <td>${new Date(o.createdAt).toLocaleDateString('en-IN')}</td>
        <td>
          <select class="filter-select" style="font-size:12px;padding:5px 8px" onchange="updateOrderStatus('${o._id}', this.value)">
            ${statusOptions.map(s => `<option value="${s}" ${s===o.status?'selected':''}>${s}</option>`).join('')}
          </select>
        </td>
      </tr>`).join('');
  } catch (err) { showToast('Failed to load orders'); }
}

async function updateOrderStatus(id, status) {
  try {
    await API.adminUpdateStatus(id, status);
    showToast(`Status updated to "${status}"`);
  } catch (err) { showToast('Update failed'); }
}

// ─────────────────────────────────────────
// USERS
// ─────────────────────────────────────────
async function loadAdminUsers() {
  try {
    const users = await API.adminUsers();
    document.getElementById('usersBody').innerHTML = users.map(u => `
      <tr>
        <td><strong>${u.name}</strong></td>
        <td>${u.email}</td>
        <td><span class="role-badge ${u.isAdmin ? 'role-admin' : 'role-user'}">${u.isAdmin ? 'Admin' : 'User'}</span></td>
        <td>${new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
      </tr>`).join('');
  } catch (err) { showToast('Failed to load users'); }
}

// ─────────────────────────────────────────
// UTILS
// ─────────────────────────────────────────
function adminLogout() {
  localStorage.removeItem('tz_user');
  location.href = '/';
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

// Init
loadStats();
