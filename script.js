/* Minimal frontend-only order demo.
   - Stores orders + stock in localStorage for quick MVP demo
   - Replace form POST to `/api/orders` when backend is ready
*/
const STOCK_KEY = 'kora_stock_v1';
const ORDERS_KEY = 'kora_orders_v1';
const DEFAULT_STOCK = { S: 8, M: 8, L: 8, XL: 6 }; // total 30
const TOTAL_INITIAL = 30;

function readStock(){
  const raw = localStorage.getItem(STOCK_KEY);
  return raw ? JSON.parse(raw) : { ...DEFAULT_STOCK };
}
function writeStock(s){ localStorage.setItem(STOCK_KEY, JSON.stringify(s)); }
function readOrders(){ const raw = localStorage.getItem(ORDERS_KEY); return raw? JSON.parse(raw):[] }
function writeOrders(o){ localStorage.setItem(ORDERS_KEY, JSON.stringify(o)); }

function updateStockUI(){
  const stock = readStock();
  const sizes = ['S','M','L','XL'];
  let total = 0;
  sizes.forEach(sz=>{
    const el = document.querySelector(`[data-size="${sz}"]`);
    if(el) el.textContent = stock[sz] ?? 0;
    total += (stock[sz] ?? 0);
  });

  const remainingEl = document.getElementById('remainingTotal');
  if(remainingEl) remainingEl.textContent = total;

  const submit = document.getElementById('submitBtn');
  if(submit){
    if(total <= 0){
      submit.disabled = true;
      submit.setAttribute('data-default-text', submit.textContent || 'Submit pre-order');
      submit.textContent = 'SOLD OUT';
    } else {
      submit.disabled = false;
      const def = submit.getAttribute('data-default-text') || 'Submit pre-order';
      submit.textContent = def;
    }
  }
}

function ensureInitialData(){
  if(!localStorage.getItem(STOCK_KEY)) writeStock(DEFAULT_STOCK);
  if(!localStorage.getItem(ORDERS_KEY)) writeOrders([]);
}

document.addEventListener('DOMContentLoaded', ()=>{
  ensureInitialData();
  updateStockUI();

    // Nike-style product carousel
    const track = document.getElementById('carouselTrack');
    const leftBtn = document.getElementById('carouselLeft');
    const rightBtn = document.getElementById('carouselRight');
    if(track && leftBtn && rightBtn){
      leftBtn.addEventListener('click', ()=>{
        track.scrollBy({left:-320,behavior:'smooth'});
      });
      rightBtn.addEventListener('click', ()=>{
        track.scrollBy({left:320,behavior:'smooth'});
      });
    }

    // Show order form only after clicking 'Order Now'
    const showOrderFormBtn = document.getElementById('showOrderFormBtn');
    const orderFormSection = document.getElementById('order-form');
    if(showOrderFormBtn && orderFormSection){
      showOrderFormBtn.addEventListener('click', ()=>{
        orderFormSection.style.display = 'block';
        showOrderFormBtn.style.display = 'none';
        orderFormSection.scrollIntoView({behavior:'smooth'});
      });
    }

  // Theme toggle (light / dark) — persists in localStorage and respects OS preference
  const THEME_KEY = 'kora_theme';
  const themeBtn = document.getElementById('themeToggle');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const storedTheme = localStorage.getItem(THEME_KEY);
  const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');
  function setTheme(t){
    document.documentElement.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
    if(themeBtn){
      themeBtn.textContent = t === 'dark' ? '☀️' : '🌙';
      themeBtn.setAttribute('aria-pressed', t === 'dark');
      themeBtn.title = t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }
    localStorage.setItem(THEME_KEY, t);
  }
  if(themeBtn){
    themeBtn.addEventListener('click', ()=> setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));
  }
  setTheme(initialTheme);

  const depositCheckbox = document.getElementById('depositPaid');
  const depositAmount = document.getElementById('depositAmount');
  if (depositCheckbox && depositAmount) {
    depositCheckbox.addEventListener('change', ()=>{
      depositAmount.disabled = !depositCheckbox.checked;
      if(!depositCheckbox.checked) depositAmount.value = 0;
      else if(Number(depositAmount.value) === 0) depositAmount.value = 500; // suggest a deposit
    });
  }

  const form = document.getElementById('checkoutForm');
  if(form){
    form.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const nameEl = document.getElementById('name');
      const phoneEl = document.getElementById('phone');
      const sizeEl = document.getElementById('size');
      const cityEl = document.getElementById('city');
      const depositEl = document.getElementById('depositAmount');

      const name = nameEl ? nameEl.value.trim() : '';
      const phone = phoneEl ? phoneEl.value.trim() : '';
      const size = sizeEl ? sizeEl.value : 'M';
      const city = cityEl ? cityEl.value.trim() : '';
      const depositPaid = depositCheckbox ? depositCheckbox.checked : false;
      const deposit = depositEl ? Number(depositEl.value) || 0 : 0;

      const stock = readStock();
      if(!name || !phone || !city){ showMessage('Please complete all required fields', true); return; }
      if(!stock[size] || stock[size] <= 0){ showMessage(`Size ${size} is sold out — choose another size`, true); return; }

      // create order (demo) — backend integration: POST to /api/orders
      const order = {
        id: 'ORD' + Date.now().toString().slice(-6),
        name, phone, size, city,
        depositPaid, deposit,
        amountDue: 4500 - (depositPaid ? deposit : 0),
        status: 'Pending',
        createdAt: new Date().toISOString()
      };

      // optimistic local save
      const orders = readOrders();
      orders.push(order);
      writeOrders(orders);

      // decrement stock locally for demo
      stock[size] = Math.max(0, (stock[size] || 0) - 1);
      writeStock(stock);
      updateStockUI();

      showMessage('Pre-order received — we will confirm payment shortly. Thank you!');
      form.reset();
      if(depositAmount) depositAmount.disabled = true;

      // Attempt to POST to backend if available (no-op if endpoint missing)
      try{
        await fetch('/api/orders', {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify(order)
        });
      }catch(err){ /* ignore — backend can be wired later */ }
    });
  }
});

function showMessage(msg, isError=false){
  const el = document.getElementById('formMessage');
  if(el){
    el.textContent = msg;
    el.style.color = isError ? 'crimson' : 'green';
    setTimeout(()=>{ el.textContent = ''; }, 5000);
  } else {
    if(isError) console.error(msg); else console.log(msg);
  }
}
