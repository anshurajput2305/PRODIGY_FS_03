let allProducts  = [];
let activeCat    = 'all';
let activeSort   = '';
let wishlist     = new Set();

async function loadProducts() {
  try {
    const params = new URLSearchParams();
    if (activeCat && activeCat !== 'all' && activeCat !== 'sale') params.set('category', activeCat);
    if (activeSort) params.set('sort', activeSort);
    const search = document.getElementById('searchInput').value.trim();
    if (search) params.set('search', search);
    allProducts = await api.get('/products?' + params.toString());

    // Client-side price filter
    const priceVal = document.getElementById('priceFilter').value;
    if (priceVal) {
      const [mn, mx] = priceVal.split('-').map(Number);
      allProducts = allProducts.filter(p => p.price >= mn && p.price <= mx);
    }
    // Sale filter
    if (activeCat === 'sale') allProducts = allProducts.filter(p => p.oldPrice);

    renderProducts(allProducts);
  } catch (err) {
    document.getElementById('prodGrid').innerHTML = '<p style="padding:24px;color:red">Could not load products: ' + err.message + '</p>';
  }
}

function applyFilters() { loadProducts(); }

function filterByCategory(cat, el) {
  activeCat = cat;
  document.querySelectorAll('.cat').forEach(c => c.classList.remove('active'));
  if (el) el.classList.add('active');
  loadProducts();
}

function renderProducts(list) {
  document.getElementById('prodCount').textContent = 'Showing ' + list.length + ' product' + (list.length !== 1 ? 's' : '');
  const grid = document.getElementById('prodGrid');
  if (!list.length) { grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:48px;color:var(--gray)">No products found</div>'; return; }
  grid.innerHTML = list.map(p => {
    const inCart = cart.some(c => c._id === p._id);
    const inWish = wishlist.has(p._id);
    const off    = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : null;
    return `
      <div class="card" onclick="openProductModal('${p._id}')">
        <div class="card-img" style="background:#f4f6f9">
          <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'"/>
          ${p.badge === 'sale' ? '<span class="card-badge badge-sale">SALE</span>' : ''}
          ${p.badge === 'new'  ? '<span class="card-badge badge-new">NEW</span>'   : ''}
          ${p.badge === 'hot'  ? '<span class="card-badge badge-hot">HOT</span>'   : ''}
          <button class="wish-btn ${inWish ? 'active' : ''}" onclick="toggleWish(event,'${p._id}')">
            ${inWish ? '❤️' : '🤍'}
          </button>
        </div>
        <div class="card-body">
          <div class="card-brand">${p.brand}</div>
          <div class="card-name">${p.name}</div>
          <div class="card-rating">
            <span class="stars">${'★'.repeat(Math.floor(p.rating))}</span>
            <span class="rating-text">${p.rating} (${p.reviews})</span>
          </div>
          <div class="card-footer">
            <div class="price-wrap">
              <span class="price">₹${p.price.toLocaleString('en-IN')}</span>
              ${p.oldPrice ? `<span class="price-old">₹${p.oldPrice.toLocaleString('en-IN')}</span><span class="off-tag">${off}% off</span>` : ''}
            </div>
            <button class="add-btn ${inCart ? 'added' : ''}" onclick="addToCart(event, ${JSON.stringify(p).replace(/"/g, '&quot;')})">
              ${inCart ? '✓ Added' : '+ Add'}
            </button>
          </div>
        </div>
      </div>`;
  }).join('');
}

async function openProductModal(id) {
  try {
    const p = await api.get('/products/' + id);
    const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : null;
    document.getElementById('mImg').innerHTML = `<img src="${p.image}" alt="${p.name}" style="width:100%;max-height:300px;object-fit:contain"/>`;
    document.getElementById('mImg').style.background = '#f4f6f9';
    document.getElementById('mBrand').textContent  = p.brand;
    document.getElementById('mTitle').textContent  = p.name;
    document.getElementById('mRating').innerHTML   = `<span class="stars">${'★'.repeat(Math.floor(p.rating))}</span> <strong>${p.rating}</strong> (${p.reviews} reviews)`;
    document.getElementById('mPrice').textContent  = '₹' + p.price.toLocaleString('en-IN');
    document.getElementById('mPriceSub').innerHTML = p.oldPrice
      ? `<span style="text-decoration:line-through;color:var(--gray)">₹${p.oldPrice.toLocaleString('en-IN')}</span> <span style="color:var(--green);font-weight:700">${off}% off</span>` : '';
    document.getElementById('mDesc').textContent   = p.description || '';
    document.getElementById('mOpts').innerHTML = `
      <div><label>Color</label><div class="opt-row">${(p.colors||[]).map((c,i)=>`<div class="opt${i===0?' sel':''}" onclick="selOpt(this)">${c}</div>`).join('')}</div></div>
      <div style="margin-top:10px"><label>Storage</label><div class="opt-row">${(p.storage||[]).map((s,i)=>`<div class="opt${i===0?' sel':''}" onclick="selOpt(this)">${s}</div>`).join('')}</div></div>`;
    const addBtn = document.getElementById('mAddBtn');
    addBtn.textContent      = cart.some(c => c._id === p._id) ? '✓ Added' : 'Add to Cart';
    addBtn.style.background = cart.some(c => c._id === p._id) ? 'var(--green)' : 'var(--blue)';
    addBtn.onclick = () => { addToCart(null, p); addBtn.textContent = '✓ Added'; addBtn.style.background = 'var(--green)'; };
    document.getElementById('mWishBtn').textContent = wishlist.has(p._id) ? '❤️' : '🤍';
    document.getElementById('mWishBtn').onclick = () => toggleWish(null, p._id);
    document.getElementById('productModal').classList.add('show');
  } catch (err) { showToast('Could not load product'); }
}

function selOpt(el) {
  el.closest('.opt-row').querySelectorAll('.opt').forEach(o => o.classList.remove('sel'));
  el.classList.add('sel');
}

function toggleWish(e, id) {
  if (e) e.stopPropagation();
  if (wishlist.has(id)) { wishlist.delete(id); showToast('Removed from wishlist'); }
  else { wishlist.add(id); showToast('Added to wishlist ❤️'); }
  renderProducts(allProducts);
}

async function loadMyOrders() {
  const el = document.getElementById('myOrdersList');
  if (!currentUser) { el.innerHTML = '<p class="sub-text">Please login to view orders.</p>'; return; }
  try {
    const orders = await api.get('/orders/my');
    if (!orders.length) { el.innerHTML = '<p class="sub-text">No orders yet. Go shop! 🛍️</p>'; return; }
    el.innerHTML = orders.map(o => `
      <div class="rev-card" style="margin-bottom:12px">
        <div class="rev-top">
          <div><div class="rev-name">Order #${o.orderId}</div><div class="rev-date">${new Date(o.createdAt).toLocaleDateString('en-IN')}</div></div>
          <span class="card-badge ${o.status==='Delivered'?'badge-new':'badge-hot'}" style="position:static">${o.status}</span>
        </div>
        <div class="rev-text">${o.items.map(i => i.name + ' x' + i.qty).join(', ')}</div>
        <div class="rev-product">Total: ₹${o.totalAmount.toLocaleString('en-IN')}</div>
      </div>`).join('');
  } catch { el.innerHTML = '<p class="sub-text">Could not load orders.</p>'; }
}
