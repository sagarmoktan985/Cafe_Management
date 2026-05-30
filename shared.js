// shared nav + footer HTML + CSS — injected by each page
const CURRENT_PAGE = document.body.dataset.page || '';

// ── Inject shared CSS ──────────────────────────────────────────────────────
const sharedCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap');

  :root {
    --brown-deep: #2c1a0e;
    --brown-mid:  #5c3317;
    --brown-warm: #8b5e3c;
    --cream:      #f5edd9;
    --cream-light:#fbf6ec;
    --gold:       #c9973a;
    --gold-light: #e8c06b;
    --text-dark:  #1e1008;
    --text-mid:   #4a2e18;
    --text-light: #9a7a5a;
    --white:      #ffffff;
    --nav-h:      68px;
    --ease:       cubic-bezier(0.16,1,0.3,1);
  }
  *,*::before,*::after { box-sizing:border-box; margin:0; padding:0; }
  html { font-size:16px; overflow-x:hidden; scroll-behavior:smooth; }
  body { font-family:'Jost',sans-serif; background:var(--cream-light); color:var(--text-dark); overflow-x:hidden; }
  img  { display:block; max-width:100%; height:auto; }
  a    { text-decoration:none; color:inherit; }
  ul   { list-style:none; }

  /* ── BUTTONS ── */
  .btn {
    display:inline-flex; align-items:center; justify-content:center; gap:.5rem;
    padding:.85rem 2rem; border:none; border-radius:2px;
    font-family:'Jost',sans-serif; font-size:.82rem; font-weight:500;
    letter-spacing:.12em; text-transform:uppercase; cursor:pointer;
    transition: transform .25s var(--ease), box-shadow .25s;
  }
  .btn:active { transform:scale(.97); }
  .btn-primary { background:var(--gold); color:var(--brown-deep); box-shadow:0 6px 24px rgba(201,151,58,.35); }
  .btn-primary:hover { box-shadow:0 10px 32px rgba(201,151,58,.5); transform:translateY(-2px); }
  .btn-outline { background:transparent; color:var(--cream); border:1.5px solid rgba(245,237,217,.5); }
  .btn-outline:hover { background:rgba(245,237,217,.08); transform:translateY(-2px); }
  .btn-dark { background:var(--brown-deep); color:var(--cream); box-shadow:0 6px 24px rgba(44,26,14,.3); }
  .btn-dark:hover { box-shadow:0 10px 32px rgba(44,26,14,.45); transform:translateY(-2px); }
  .section-label {
    font-size:.7rem; font-weight:500; letter-spacing:.24em; text-transform:uppercase; color:var(--gold);
  }

  /* ── NAV ── */
  .nav {
    position:fixed; top:0; left:0; right:0; z-index:900;
    height:var(--nav-h);
    display:flex; align-items:center; justify-content:space-between;
    padding:0 5%;
    background:rgba(27,14,6,.92);
    backdrop-filter:blur(16px);
    -webkit-backdrop-filter:blur(16px);
    border-bottom:1px solid rgba(245,237,217,.06);
  }
  .nav-logo {
    font-family:'Cormorant Garamond',serif;
    font-size:1.4rem; font-weight:600; color:var(--cream); letter-spacing:.05em;
    white-space:nowrap; flex-shrink:0;
  }
  .nav-logo span { color:var(--gold); }

  .nav-links {
    display:flex; align-items:center; gap:2rem;
  }
  .nav-links a {
    font-size:.75rem; font-weight:400; letter-spacing:.12em; text-transform:uppercase;
    color:rgba(245,237,217,.7); transition:color .2s; white-space:nowrap;
  }
  .nav-links a:hover, .nav-links a.active { color:var(--gold); }
  .nav-links .nav-cta {
    padding:.55rem 1.3rem !important; font-size:.72rem !important;
  }

  /* hamburger — hidden on desktop */
  .nav-hamburger {
    display:none; flex-direction:column; gap:5px;
    cursor:pointer; padding:10px 6px; background:none; border:none;
    margin-right:-6px; flex-shrink:0;
  }
  .nav-hamburger span {
    display:block; width:22px; height:1.5px; background:var(--cream);
    transition:.3s;
  }

  /* ── MOBILE MENU OVERLAY ── */
  .mobile-menu {
    display:none; position:fixed; inset:0;
    background:rgba(27,14,6,.98); z-index:1000;
    flex-direction:column; align-items:center; justify-content:center;
    gap:2rem;
  }
  .mobile-menu.open { display:flex; }
  .mobile-menu a {
    font-family:'Cormorant Garamond',serif; font-size:2rem;
    color:var(--cream); letter-spacing:.05em; transition:color .2s;
  }
  .mobile-menu a:hover, .mobile-menu a.active { color:var(--gold); }
  .mobile-close {
    position:absolute; top:20px; right:22px;
    font-size:1.8rem; color:var(--cream); cursor:pointer;
    background:none; border:none; padding:10px; line-height:1;
  }

  /* ── FOOTER ── */
  footer {
    background:var(--brown-deep); padding:4.5rem 5% 2rem;
  }
  .footer-grid {
    display:grid; grid-template-columns:2fr 1fr 1fr 1fr;
    gap:3rem; padding-bottom:2.5rem;
    border-bottom:1px solid rgba(245,237,217,.1); margin-bottom:1.5rem;
  }
  .footer-logo {
    font-family:'Cormorant Garamond',serif; font-size:1.5rem; font-weight:600;
    color:var(--cream); letter-spacing:.05em; margin-bottom:1rem; display:block;
  }
  .footer-logo span { color:var(--gold); }
  .footer-brand p {
    font-size:.82rem; color:rgba(245,237,217,.48); font-weight:300;
    line-height:1.75; margin-bottom:1.5rem; max-width:260px;
  }
  .social-links { display:flex; gap:.7rem; }
  .social-link {
    width:40px; height:40px; border:1.5px solid rgba(245,237,217,.2); border-radius:50%;
    display:flex; align-items:center; justify-content:center;
    color:rgba(245,237,217,.55); font-size:.9rem; transition:all .2s;
  }
  .social-link:hover { border-color:var(--gold); color:var(--gold); }
  .footer-col h4 {
    font-family:'Cormorant Garamond',serif; font-size:1rem;
    color:var(--cream); margin-bottom:1rem;
  }
  .footer-col ul { display:flex; flex-direction:column; gap:.55rem; }
  .footer-col ul li a {
    font-size:.8rem; color:rgba(245,237,217,.44); font-weight:300;
    transition:color .2s; display:inline-block; padding:3px 0;
  }
  .footer-col ul li a:hover { color:var(--gold); }
  .footer-bottom {
    display:flex; justify-content:space-between; align-items:center;
    flex-wrap:wrap; gap:.8rem;
  }
  .footer-bottom p { font-size:.75rem; color:rgba(245,237,217,.28); }

  /* ── MODALS ── */
  .modal-overlay {
    position:fixed; inset:0; background:rgba(27,14,6,.88); z-index:2000;
    display:flex; align-items:center; justify-content:center;
    opacity:0; pointer-events:none; transition:opacity .3s; padding:1.2rem;
  }
  .modal-overlay.open { opacity:1; pointer-events:all; }
  .modal {
    background:var(--cream-light); border-radius:6px; width:100%;
    max-width:500px; padding:2.5rem; position:relative;
    transform:scale(.94); transition:transform .35s var(--ease);
    max-height:92vh; overflow-y:auto;
  }
  .modal-overlay.open .modal { transform:scale(1); }
  .modal-close {
    position:absolute; top:1rem; right:1.2rem; background:none; border:none;
    font-size:1.5rem; cursor:pointer; color:var(--text-light);
    transition:color .2s; padding:8px; line-height:1;
  }
  .modal-close:hover { color:var(--brown-deep); }
  .modal h3 {
    font-family:'Cormorant Garamond',serif; font-size:1.7rem;
    color:var(--brown-deep); margin-bottom:.4rem;
  }
  .modal > p { font-size:.86rem; color:var(--text-light); margin-bottom:1.5rem; line-height:1.6; }
  .form-group { margin-bottom:1.1rem; }
  .form-group label {
    display:block; font-size:.72rem; font-weight:500; letter-spacing:.1em;
    text-transform:uppercase; color:var(--text-mid); margin-bottom:.4rem;
  }
  .form-group input, .form-group select, .form-group textarea {
    width:100%; padding:.8rem 1rem; border:1.5px solid rgba(92,51,23,.2);
    border-radius:3px; background:var(--white); font-family:'Jost',sans-serif;
    font-size:16px; color:var(--text-dark); transition:border-color .2s; outline:none;
  }
  .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
    border-color:var(--gold);
  }
  .form-row { display:grid; grid-template-columns:1fr 1fr; gap:1rem; }
  .modal-submit { width:100%; margin-top:.6rem; padding:1rem !important; min-height:50px; }

  /* ── TOAST ── */
  .cart-toast {
    position:fixed; bottom:1.5rem; right:1.5rem; z-index:3000;
    background:var(--brown-deep); color:var(--cream);
    padding:.9rem 1.4rem; border-radius:4px; border-left:3px solid var(--gold);
    display:flex; align-items:center; gap:.8rem;
    box-shadow:0 8px 28px rgba(0,0,0,.25);
    transform:translateY(100px); opacity:0; transition:all .4s var(--ease);
    max-width:calc(100vw - 3rem);
  }
  .cart-toast.show { transform:none; opacity:1; }
  .toast-text { font-size:.85rem; }
  .toast-pts {
    background:rgba(201,151,58,.2); color:var(--gold); font-size:.72rem;
    font-weight:500; letter-spacing:.1em; padding:.2rem .65rem; border-radius:100px;
  }

  /* ── PAGE BODY OFFSET (for fixed nav) ── */
  body > *:not(.nav):not(.mobile-menu) { }
  .page-content { padding-top:var(--nav-h); }

  /* ── RESPONSIVE ── */
  @media (max-width:768px) {
    .nav-links { display:none; }
    .nav-hamburger { display:flex; }
    .footer-grid { grid-template-columns:1fr 1fr; gap:2rem; }
    .footer-bottom { flex-direction:column; text-align:center; }
    .form-row { grid-template-columns:1fr; }
    .modal { padding:1.5rem; }
    .cart-toast { bottom:1rem; right:1rem; left:1rem; max-width:none; }
  }
  @media (max-width:480px) {
    .footer-grid { grid-template-columns:1fr; }
    .nav-logo { font-size:1.2rem; }
  }
`;

const styleEl = document.createElement('style');
styleEl.textContent = sharedCSS;
document.head.prepend(styleEl);

// ── Inject NAV ────────────────────────────────────────────────────────────
const pages = [
  { href:'index.html',   label:'Home'     },
  { href:'menu.html',    label:'Menu'     },
  { href:'about.html',   label:'Our Story'},
  { href:'gallery.html', label:'Gallery'  },
  { href:'contact.html', label:'Visit Us' },
];

function navLink(p) {
  const active = CURRENT_PAGE === p.href ? ' class="active"' : '';
  return `<li><a href="${p.href}"${active}>${p.label}</a></li>`;
}
function mobileLink(p) {
  const active = CURRENT_PAGE === p.href ? ' class="active"' : '';
  return `<a href="${p.href}"${active} onclick="closeMobileMenu()">${p.label}</a>`;
}

document.body.insertAdjacentHTML('afterbegin', `
  <nav class="nav" id="navbar">
    <a href="index.html" class="nav-logo">Mukesh <span>Brew</span> Haven</a>
    <ul class="nav-links">
      ${pages.map(navLink).join('')}
      <li><a href="#" class="btn btn-primary nav-cta" onclick="openModal('reservation');return false;">Reserve</a></li>
    </ul>
    <button class="nav-hamburger" onclick="openMobileMenu()" aria-label="Open menu">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <div class="mobile-menu" id="mobileMenu">
    <button class="mobile-close" onclick="closeMobileMenu()" aria-label="Close">✕</button>
    ${pages.map(mobileLink).join('')}
    <a href="#" class="btn btn-primary" onclick="closeMobileMenu();openModal('reservation');return false;">Reserve a Table</a>
  </div>
`);

// ── Inject FOOTER ─────────────────────────────────────────────────────────
document.body.insertAdjacentHTML('beforeend', `
  <footer>
    <div class="footer-grid">
      <div class="footer-brand">
        <span class="footer-logo">Mukesh <span>Brew</span> Haven</span>
        <p>A family-crafted café in the heart of Kathmandu. Where every visit feels like coming home.</p>
        <div class="social-links">
          <a href="#" class="social-link" aria-label="Instagram">📷</a>
          <a href="#" class="social-link" aria-label="Facebook">📘</a>
          <a href="#" class="social-link" aria-label="TikTok">🎵</a>
          <a href="#" class="social-link" aria-label="Twitter">🐦</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Visit</h4>
        <ul>
          <li><a href="menu.html">Our Menu</a></li>
          <li><a href="about.html">Our Story</a></li>
          <li><a href="gallery.html">Gallery</a></li>
          <li><a href="contact.html">Find Us</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Order</h4>
        <ul>
          <li><a href="#" onclick="openModal('order');return false;">Order Online</a></li>
          <li><a href="#" onclick="openModal('reservation');return false;">Reserve a Table</a></li>
          <li><a href="#" onclick="openModal('rewards');return false;">Brew Rewards</a></li>
          <li><a href="#">Gift Cards</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Info</h4>
        <ul>
          <li><a href="#">Press & Media</a></li>
          <li><a href="#">Catering</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Privacy Policy</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 Mukesh Brew Haven. All rights reserved.</p>
      <p>Brewed with ❤️ in Kathmandu, Nepal.</p>
    </div>
  </footer>

  <!-- RESERVATION MODAL -->
  <div class="modal-overlay" id="reservationModal">
    <div class="modal">
      <button class="modal-close" onclick="closeModal('reservation')" aria-label="Close">✕</button>
      <h3>Reserve Your Table</h3>
      <p>We'd love to have you. Fill in the details and we'll confirm within the hour.</p>
      <div class="form-group"><label>Full Name</label><input type="text" placeholder="Mukesh Sharma"/></div>
      <div class="form-row">
        <div class="form-group"><label>Date</label><input type="date"/></div>
        <div class="form-group"><label>Time</label>
          <select><option>7:00 AM</option><option>9:00 AM</option><option>12:00 PM</option><option>2:00 PM</option><option>6:00 PM</option><option>8:00 PM</option></select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Guests</label>
          <select><option>1 Guest</option><option>2 Guests</option><option>3 Guests</option><option>4 Guests</option><option>5+ Guests</option></select>
        </div>
        <div class="form-group"><label>Phone</label><input type="tel" placeholder="+977 98XXXXXXXX"/></div>
      </div>
      <div class="form-group"><label>Special Requests</label><textarea rows="2" placeholder="Anniversary, dietary needs..."></textarea></div>
      <button class="btn btn-primary modal-submit" onclick="submitReservation()">Confirm Reservation →</button>
    </div>
  </div>

  <!-- ORDER MODAL -->
  <div class="modal-overlay" id="orderModal">
    <div class="modal">
      <button class="modal-close" onclick="closeModal('order')" aria-label="Close">✕</button>
      <h3>Order Online</h3>
      <p>Place your order for pickup or delivery. Earn Brew Points with every purchase!</p>
      <div class="form-group"><label>Your Name</label><input type="text" placeholder="Full Name"/></div>
      <div class="form-group"><label>Phone Number</label><input type="tel" placeholder="+977 98XXXXXXXX"/></div>
      <div class="form-group"><label>Order Type</label>
        <select><option>Pickup – Ready in 15 mins</option><option>Delivery – 30-45 mins</option></select>
      </div>
      <div class="form-group"><label>Your Order</label><textarea rows="3" placeholder="Describe your order..."></textarea></div>
      <div class="form-group"><label>Rewards ID (Optional)</label><input type="text" placeholder="Enter your Brew Rewards ID"/></div>
      <button class="btn btn-primary modal-submit" onclick="submitOrder()">Place Order & Earn Points →</button>
    </div>
  </div>

  <!-- REWARDS MODAL -->
  <div class="modal-overlay" id="rewardsModal">
    <div class="modal">
      <button class="modal-close" onclick="closeModal('rewards')" aria-label="Close">✕</button>
      <h3>Join Brew Rewards</h3>
      <p>Free to join. Start earning on your very first cup.</p>
      <div class="form-group"><label>Full Name</label><input type="text" placeholder="Your name"/></div>
      <div class="form-row">
        <div class="form-group"><label>Email</label><input type="email" placeholder="your@email.com"/></div>
        <div class="form-group"><label>Phone</label><input type="tel" placeholder="+977 98XXXXXXXX"/></div>
      </div>
      <div class="form-group"><label>Birthday (for a free drink!)</label><input type="date"/></div>
      <button class="btn btn-primary modal-submit" onclick="submitRewards()">Create My Rewards Account ⭐</button>
    </div>
  </div>

  <!-- TOAST -->
  <div class="cart-toast" id="cartToast" role="status" aria-live="polite">
    <span>☕</span>
    <span class="toast-text" id="toastText">Added!</span>
    <span class="toast-pts" id="toastPts">+50 pts</span>
  </div>
`);

// ── Shared JS ─────────────────────────────────────────────────────────────
function openMobileMenu() {
  document.getElementById('mobileMenu').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.body.style.overflow = '';
}
function openModal(type) {
  const ids = { reservation:'reservationModal', order:'orderModal', rewards:'rewardsModal' };
  const el = document.getElementById(ids[type]);
  if (el) el.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(type) {
  const ids = { reservation:'reservationModal', order:'orderModal', rewards:'rewardsModal' };
  const el = document.getElementById(ids[type]);
  if (el) el.classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(o => o.classList.remove('open'));
    document.body.style.overflow = '';
    closeMobileMenu();
  }
});
document.querySelectorAll('.modal-overlay').forEach(o => {
  o.addEventListener('click', e => {
    if (e.target === o) { o.classList.remove('open'); document.body.style.overflow = ''; }
  });
});

let toastTimeout;
function showToast(msg, pts) {
  const toast = document.getElementById('cartToast');
  document.getElementById('toastText').textContent = msg;
  document.getElementById('toastPts').textContent = pts;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 3500);
}
function addToCart(name, pts) { showToast(`${name} added!`, `+${pts} pts`); }
function submitReservation() { closeModal('reservation'); showToast('🗓 Table reserved! SMS on its way.', '✓'); }
function submitOrder()       { closeModal('order');       showToast('📦 Order received! Ready in 15 mins.', '✓'); }
function submitRewards()     { closeModal('rewards');     showToast('⭐ Welcome! 100 welcome points added.', '+100'); }
