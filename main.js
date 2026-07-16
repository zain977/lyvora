// INTRO SPLASH
(function(){
  const splash = document.getElementById('introSplash');
  if (!splash) return;
  document.body.classList.add('intro-active');
  function endIntro(){
    splash.classList.add('hide');
    document.body.classList.remove('intro-active');
    setTimeout(() => splash.remove(), 850);
  }
  setTimeout(endIntro, 2600);
  splash.addEventListener('click', endIntro);
})();

// STICKY NAVBAR SHADOW
const navbar = document.getElementById('navbar');
if (navbar){
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// MOBILE MENU
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navBackdrop = document.getElementById('navBackdrop');
function closeMenu(){ if(navLinks) navLinks.classList.remove('open'); if(navBackdrop) navBackdrop.classList.remove('show'); }
if (menuToggle){
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navBackdrop.classList.toggle('show');
  });
}
if (navBackdrop) navBackdrop.addEventListener('click', closeMenu);
if (navLinks) navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

// TOAST HELPER
const toast = document.getElementById('toast');
const toastText = document.getElementById('toastText');
let toastTimer;
function showToast(msg){
  if (!toast) return;
  toastText.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// SHARED CART / WISHLIST COUNTS (persist across pages)
function getCount(key){ return parseInt(localStorage.getItem(key) || '0', 10); }
function setCount(key, val){ localStorage.setItem(key, val); }

let wishCount = getCount('lyvora_wish');
let cartCount = getCount('lyvora_cart');
const wishCountEl = document.getElementById('wishCount');
const cartCountEl = document.getElementById('cartCount');
if (wishCountEl) wishCountEl.textContent = wishCount;
if (cartCountEl) cartCountEl.textContent = cartCount;

// WISHLIST
document.querySelectorAll('.wish-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    wishCount += btn.classList.contains('active') ? 1 : -1;
    if (wishCount < 0) wishCount = 0;
    setCount('lyvora_wish', wishCount);
    if (wishCountEl) wishCountEl.textContent = wishCount;
    showToast(btn.classList.contains('active') ? 'أُضيف إلى المفضلة' : 'أُزيل من المفضلة');
  });
});

// ADD TO CART
document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    setCount('lyvora_cart', cartCount);
    if (cartCountEl) cartCountEl.textContent = cartCount;
    showToast('تمت إضافة المنتج للسلة');
  });
});

// COPY PROMO CODE
const copyCodeBtn = document.getElementById('copyCode');
if (copyCodeBtn){
  copyCodeBtn.addEventListener('click', function(){
    const code = 'LYVORA10';
    const done = () => { showToast('تم نسخ الكود: ' + code); };
    if (navigator.clipboard) { navigator.clipboard.writeText(code).then(done).catch(done); }
    else { done(); }
  });
}

// FILTER CHIPS (category pages)
document.querySelectorAll('.filter-chips').forEach(group => {
  group.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      group.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });
});

// NEWSLETTER SUBSCRIBE
const subscribeBtn = document.getElementById('subscribeBtn');
if (subscribeBtn){
  subscribeBtn.addEventListener('click', function(){
    const input = this.previousElementSibling;
    if (input.value.trim()){
      showToast('شكراً لاشتراكك!');
      input.value = '';
    } else {
      showToast('من فضلك أدخلي بريدك الإلكتروني');
    }
  });
}

// FADE-UP ON SCROLL
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// SMOOTH ANCHOR SCROLL (in-page only)
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length > 1){
      const target = document.querySelector(id);
      if (target){
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});