let cart = [];

function addToCart(e, product) {
  if (e) e.stopPropagation();
  const existing = cart.find(c => c._id === product._id);
  if (existing) existing.qty++;
  else cart.push({ ...product, qty: 1 });
  updateCartUI();
  renderProducts(allProducts);
  showToast(product.name + ' added to cart! 🛒');
}

function removeFromCart(id) {
  cart = cart.filter(c => c._id !== id);
  updateCartUI();
  renderProducts(allProducts);
}

function changeQty(id, delta) {
  const item = cart.find(c => c._id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else updateCartUI();
}

function updateCartUI() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cartCount').textContent = total;

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const delivery = subtotal >= 999 ? 0 : 49;

  document.getElementById('dSubtotal').textContent = '₹' + subtotal.toLocaleString('en-IN');
  document.getElementById('dDelivery').textContent = delivery === 0 ? 'FREE' : '₹' + delivery;
  document.getElementById('dTotal').textContent    = '₹' + (subtotal + delivery).toLocaleString('en-IN');
  document.getElementById('drawerFooter').style.display = cart.length ? 'block' : 'none';

  const body = document.getElementById('drawerBody');
  if (!cart.length) {
    body.innerHTML = '<div class="empty-cart"><div class="big">🛒</div><div>Cart is empty</div></div>';
    return;
  }
  body.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="ci-img" style="background:#f4f6f9">
        <img src="${item.image}" alt="${item.name}" style="width:100%;height:100%;object-fit:contain;border-radius:6px"/>
      </div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</div>
        <div class="ci-row">
          <div class="qty-row">
            <button class="qty-btn" onclick="changeQty('${item._id}',-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${item._id}',1)">+</button>
          </div>
          <button class="rm-btn" onclick="removeFromCart('${item._id}')">🗑</button>
        </div>
      </div>
    </div>`).join('');
}

function openCart()  { document.getElementById('overlay').classList.add('show'); document.getElementById('drawer').classList.add('show'); }
function closeCart() { document.getElementById('overlay').classList.remove('show'); document.getElementById('drawer').classList.remove('show'); }

function placeOrder() {
  if (!cart.length) return;
  if (!currentUser) { openModal('loginModal'); showToast('Please login to place an order'); return; }
  closeCart();
  // Pre-fill name
  if (currentUser) document.getElementById('chkName').value = currentUser.name;
  openModal('checkoutModal');
}

async function confirmOrder() {
  const address = {
    fullName: document.getElementById('chkName').value.trim(),
    phone:    document.getElementById('chkPhone').value.trim(),
    street:   document.getElementById('chkStreet').value.trim(),
    city:     document.getElementById('chkCity').value.trim(),
    pincode:  document.getElementById('chkPin').value.trim(),
  };
  if (!address.fullName || !address.phone || !address.street || !address.pincode) {
    document.getElementById('chkError').textContent = 'Please fill all fields';
    return;
  }
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const delivery = subtotal >= 999 ? 0 : 49;
  try {
    const order = await api.post('/orders', {
      items: cart.map(c => ({ product: c._id, name: c.name, image: c.image, price: c.price, qty: c.qty })),
      totalAmount: subtotal + delivery,
      delivery,
      address,
    });
    cart = [];
    updateCartUI();
    closeModal('checkoutModal');
    showToast('Order placed! ID: ' + order.orderId + ' 🎉');
  } catch (err) {
    document.getElementById('chkError').textContent = err.message;
  }
}
