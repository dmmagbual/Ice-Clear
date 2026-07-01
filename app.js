const BUSINESS = {
  name: 'ICE MASTER',
  phone: '09XX XXX XXXX',
  smsNumber: '09XXXXXXXXX',
  whatsappNumber: '639XXXXXXXXX',
  currency: '₱'
};

const PRODUCTS = [
  { id: 'tube-ice-5kg', icon: '🧊', name: 'Tube Ice', size: '5 kg bag', price: 45, description: 'Clear tube ice for homes, drinks, and small stores.' },
  { id: 'tube-ice-10kg', icon: '🧊', name: 'Tube Ice', size: '10 kg bag', price: 85, description: 'Best seller for sari-sari stores and food businesses.' },
  { id: 'tube-ice-sack', icon: '❄️', name: 'Bulk Tube Ice', size: 'Sack / wholesale', price: 180, description: 'For markets, restaurants, events, and resorts.' },
  { id: 'purified-water', icon: '💧', name: 'Purified Water', size: '5 gallon refill', price: 30, description: 'Clean drinking water refill for home and office.' },
  { id: 'cube-ice-event', icon: '🥤', name: 'Event Ice Pack', size: 'Party bundle', price: 350, description: 'Suggested bundle for birthdays, fiestas, and gatherings.' },
  { id: 'retailer-bundle', icon: '🏪', name: 'Retailer Bundle', size: 'Daily store supply', price: 500, description: 'Starter package for shops and repeat customers.' }
];

const DELIVERY_AREAS = [
  { area: 'Pick-up at plant', fee: 0 },
  { area: 'Nearby barangays', fee: 30 },
  { area: 'Within city / municipality', fee: 60 },
  { area: 'Outside standard route', fee: 120 }
];

const peso = value => BUSINESS.currency + Number(value || 0).toLocaleString('en-PH');
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function initNavigation(){
  const toggle = $('#navToggle');
  const links = $('#navLinks');
  toggle?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
}

function renderProducts(){
  $('#productGrid').innerHTML = PRODUCTS.map(product => `
    <article class="product-card">
      <div class="product-icon">${product.icon}</div>
      <h3>${product.name}</h3>
      <p><strong>${product.size}</strong></p>
      <p>${product.description}</p>
      <div class="price">${peso(product.price)}</div>
    </article>
  `).join('');

  $('#orderProducts').innerHTML = PRODUCTS.map(product => `
    <label class="qty-row" for="qty-${product.id}">
      <span><strong>${product.name}</strong><br>${product.size} · ${peso(product.price)}</span>
      <input id="qty-${product.id}" data-product="${product.id}" type="number" min="0" max="999" step="1" value="0" inputmode="numeric" />
    </label>
  `).join('');

  $('#areaSelect').innerHTML = DELIVERY_AREAS.map((area, index) => `<option value="${index}">${area.area} — ${peso(area.fee)}</option>`).join('');
}

function calculateTotal(){
  let subtotal = 0;
  $$('#orderProducts input').forEach(input => {
    const product = PRODUCTS.find(item => item.id === input.dataset.product);
    subtotal += product.price * Number(input.value || 0);
  });
  const area = DELIVERY_AREAS[Number($('#areaSelect').value || 0)];
  const delivery = subtotal > 0 ? area.fee : 0;
  $('#subtotal').textContent = peso(subtotal);
  $('#deliveryFee').textContent = peso(delivery);
  $('#total').textContent = peso(subtotal + delivery);
  return { subtotal, delivery, total: subtotal + delivery };
}

function collectOrder(form){
  const formData = new FormData(form);
  const items = $$('#orderProducts input')
    .map(input => ({ ...PRODUCTS.find(product => product.id === input.dataset.product), qty: Number(input.value || 0) }))
    .filter(item => item.qty > 0);
  const totals = calculateTotal();
  const orderId = `IM-${new Date().getFullYear()}${String(Date.now()).slice(-7)}`;
  return {
    id: orderId,
    status: 'Request generated — waiting for staff confirmation',
    createdAt: new Date().toLocaleString('en-PH'),
    name: formData.get('name'),
    phone: formData.get('phone'),
    address: formData.get('address'),
    date: formData.get('date'),
    time: formData.get('time'),
    payment: formData.get('payment'),
    area: DELIVERY_AREAS[Number(formData.get('area'))],
    notes: formData.get('notes'),
    items,
    totals
  };
}

function orderMessage(order){
  const lines = [
    `ICE MASTER ORDER REQUEST`,
    `Order ID: ${order.id}`,
    `Name: ${order.name}`,
    `Phone: ${order.phone}`,
    `Address: ${order.address}`,
    `Area: ${order.area.area}`,
    `Delivery: ${order.date} / ${order.time}`,
    `Payment: ${order.payment}`,
    '',
    'Items:',
    ...order.items.map(item => `- ${item.qty} x ${item.name} (${item.size}) = ${peso(item.qty * item.price)}`),
    '',
    `Subtotal: ${peso(order.totals.subtotal)}`,
    `Delivery Fee: ${peso(order.totals.delivery)}`,
    `Estimated Total: ${peso(order.totals.total)}`,
    order.notes ? `Notes: ${order.notes}` : '',
    '',
    'Please confirm availability and delivery time. Thank you.'
  ];
  return lines.filter(Boolean).join('\n');
}

function saveOrder(order){
  const orders = JSON.parse(localStorage.getItem('iceMasterOrders') || '[]');
  orders.unshift(order);
  localStorage.setItem('iceMasterOrders', JSON.stringify(orders.slice(0, 20)));
  localStorage.setItem('iceMasterLastOrder', JSON.stringify(order));
}

function renderOrderResult(order){
  const message = orderMessage(order);
  const encoded = encodeURIComponent(message);
  $('#orderResult').hidden = false;
  $('#orderResult').innerHTML = `
    <h3>✅ Order request generated</h3>
    <p><strong>${order.id}</strong> has been saved on this device. Send it to ICE MASTER for confirmation.</p>
    <pre>${message}</pre>
    <div class="link-row">
      <a class="btn primary" href="sms:${BUSINESS.smsNumber}?&body=${encoded}">Send by SMS</a>
      <a class="btn ghost" href="https://wa.me/${BUSINESS.whatsappNumber}?text=${encoded}" target="_blank" rel="noopener">Send by WhatsApp</a>
      <button class="btn ghost" type="button" id="copyOrder">Copy Order Text</button>
    </div>
  `;
  $('#copyOrder').addEventListener('click', async () => {
    await navigator.clipboard.writeText(message);
    $('#copyOrder').textContent = 'Copied!';
  });
  $('#orderResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function initOrderForm(){
  const form = $('#orderForm');
  form.date.valueAsDate = new Date();
  form.addEventListener('input', calculateTotal);
  form.addEventListener('change', calculateTotal);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const selectedCount = $$('#orderProducts input').reduce((sum, input) => sum + Number(input.value || 0), 0);
    if(selectedCount === 0){ alert('Please select at least one product.'); return; }
    const order = collectOrder(form);
    saveOrder(order);
    renderOrderResult(order);
  });
  $('#repeatBtn').addEventListener('click', () => {
    const last = JSON.parse(localStorage.getItem('iceMasterLastOrder') || 'null');
    if(!last){ alert('No previous order saved on this device yet.'); return; }
    form.name.value = last.name || '';
    form.phone.value = last.phone || '';
    form.address.value = last.address || '';
    form.time.value = last.time || '';
    form.payment.value = last.payment || 'Cash on Delivery';
    $$('#orderProducts input').forEach(input => {
      const item = last.items.find(orderItem => orderItem.id === input.dataset.product);
      input.value = item ? item.qty : 0;
    });
    calculateTotal();
  });
  calculateTotal();
}

function initTracking(){
  $('#trackBtn').addEventListener('click', () => {
    const query = $('#trackInput').value.trim().toLowerCase();
    const orders = JSON.parse(localStorage.getItem('iceMasterOrders') || '[]');
    const matches = orders.filter(order => order.id.toLowerCase().includes(query) || String(order.phone).toLowerCase().includes(query));
    $('#trackResult').innerHTML = matches.length ? matches.map(order => `
      <article>
        <strong>${order.id}</strong><br>
        ${order.status}<br>
        ${order.createdAt}<br>
        Estimated total: ${peso(order.totals.total)}
      </article>
    `).join('<hr>') : 'No matching saved order found on this device.';
  });
}

function initInstallPrompt(){
  const installBtn = $('#installBtn');
  let deferredPrompt;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredPrompt = event;
    installBtn.hidden = false;
  });
  installBtn.addEventListener('click', async () => {
    if(!deferredPrompt){ alert('Open this website in Chrome/Edge on Android, then choose Add to Home Screen or Install App.'); return; }
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.hidden = true;
  });
}

function initPwa(){
  if('serviceWorker' in navigator){
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(console.warn));
  }
}

function init(){
  $('#year').textContent = new Date().getFullYear();
  $('#contactPhone').textContent = BUSINESS.phone;
  initNavigation();
  renderProducts();
  initOrderForm();
  initTracking();
  initInstallPrompt();
  initPwa();
}

document.addEventListener('DOMContentLoaded', init);
