const stepLabels = ['Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

async function trackOrder() {
  const id     = document.getElementById('trackInput').value.trim().toUpperCase();
  const result = document.getElementById('trackResult');
  if (!id) { showToast('Enter an order ID'); return; }
  try {
    const order = await api.get('/orders/track/' + id);
    const step  = stepLabels.indexOf(order.status);
    document.getElementById('trackId').textContent     = 'Order: ' + order.orderId;
    document.getElementById('trackStatus').textContent = order.status;
    document.getElementById('trackSteps').innerHTML = stepLabels.map((label, i) => {
      const cls = i < step ? 'done' : i === step ? 'cur' : '';
      return `<div class="step">
        <div class="step-dot ${cls}">${i < step ? '✓' : i + 1}</div>
        <div class="step-name ${cls}">${label}</div>
      </div>`;
    }).join('');
    result.classList.add('show');
  } catch (err) {
    showToast('Order not found');
    result.classList.remove('show');
  }
}
