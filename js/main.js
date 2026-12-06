/* main.js — Header, Footer, ерөнхий хөдөлгөөнүүд */

const NAV = [
  ["index.html", "Нүүр", "home", "🏠"],
  ["products.html", "Бүтээгдэхүүн", "products", "🛒"],
  ["about.html", "Бидний тухай", "about", '<i class="fa-solid fa-user"></i>'],
  ["order.html", "Захиалга өгөх", "order", "📅"]
];

const page = document.body.dataset.page;


function buildHeader() {
    const links = NAV.map(n => `<a href="${n[0]}" class="${n[2] === page ? "active" : ""}"><i>${n[3]}</i>${n[1]}</a>`).join("");
  return `<header class="header" id="header"><div class="container header-in">
    <a class="brand" href="index.html"><img src="images/Logo.jpeg" alt="Лого"><span><b>Билэгт Ус</b><small>Цэвэр усаа хайрлая!</small></span></a>
    <nav class="nav" id="nav">${links}</nav>
    <div class="tools">
      <div class="preview" title="Responsive Preview">
        <button data-view="desktop" title="Desktop">🖥</button><button data-view="tablet" title="Tablet">▭</button><button data-view="mobile" title="Mobile">📱</button>
      </div>
      <button id="themeBtn" aria-label="Dark/Light">🌙</button>
      <a href="profile.html" class="profile-ico ${page === "profile" ? "active" : ""}" aria-label="My Profile"><i class="fa-solid fa-user"></i></a>
      <button id="burger" aria-label="Цэс">☰</button>
    </div></div></header>`;
}

function buildFooter() {
  return `<footer class="footer"><div class="container">
    <div class="partner-row"><span>ТЗҮУГ</span><span>НЗДТГ</span><span>И-март</span><span>Голомт банк</span><span>Эмнэлгүүд</span></div>
    <div class="footer-grid">
      <div><img src="images/Logo.jpeg" alt="Лого" height="40"><h4>Билэгт Ус – Скай Импекс ХХК</h4><p>БНСУ-аас ус цэвэршүүлэгч, шүүлтүүр импортолдог 14 жилийн туршлагатай компани.</p></div>
      <div><h4>Цэс</h4>${NAV.map(n => `<a href="${n[0]}">${n[1]}</a>`).join("")}</div>
      <div><h4>Холбоо барих</h4><p>📞 99186600, 94956618</p><p>✉ info@bileg.us</p>
        <p>📍 ХУД, 120 мянгат, Цэнгэлдэх хотхон, 207-р байр, 14 тоот, Улаанбаатар</p>
        <p><a href="https://www.facebook.com/skybileg.us" target="_blank">Facebook</a> · <a href="https://www.instagram.com/bileg.us/" target="_blank">Instagram</a></p></div>
    </div>
    <iframe class="map" loading="lazy" title="Байршил" src="https://www.google.com/maps?q=120+мянгат+Цэнгэлдэх+хотхон+Улаанбаатар&output=embed"></iframe>
    <p class="copy">© 2026 Билэгт Ус · Скай Импекс ХХК</p>
  </div></footer>
  <div class="modal" id="modal" hidden><div class="modal-box"><button class="modal-close" id="modalClose">✕</button><div id="modalBody"></div></div></div>`;
}

document.getElementById("site-header").innerHTML = buildHeader();
document.getElementById("site-footer").innerHTML = buildFooter();
document.documentElement.classList.add("js-ready");        // CSS-ийн reveal, loader-ийг идэвхжүүлнэ
setTheme(getSavedTheme());                                 // theme.js-ийн функц: товчны icon-ыг шинэчилнэ

/* --- Ачаалах animation нуух --- */
const loader = document.getElementById("loader");
const hideLoader = () => loader.classList.add("hide");
window.addEventListener("load", hideLoader);
setTimeout(hideLoader, 3000);                              // нөөц: 3 сек-д заавал нуугдана

/* --- Header: scroll хийхэд тодрох --- */
const header = document.getElementById("header");
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);
  toTop.classList.toggle("show", window.scrollY > 400);    // Back to top товч
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* --- Hamburger цэс --- */
const nav = document.getElementById("nav");
document.getElementById("burger").addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

/* --- Scroll reveal (fade-in) --- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* --- Responsive Preview: хуудсыг iframe-д тодорхой өргөнөөр харуулна --- */
if (window.self !== window.top) {
  document.querySelector(".preview").remove();             // iframe дотор давхар preview хэрэггүй
} else {
  document.querySelectorAll(".preview button").forEach(b =>
    b.addEventListener("click", () => showPreview(b.dataset.view)));
}
function showPreview(view) {
  const old = document.getElementById("previewOverlay");
  if (old) old.remove();
  if (view === "desktop") return;                          // Desktop = энгийн харагдац
  const w = view === "tablet" ? 768 : 390;
  const ov = document.createElement("div");
  ov.id = "previewOverlay";
  ov.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:150;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:10px";
  ov.innerHTML = `<button style="padding:8px 18px;border:0;border-radius:999px;cursor:pointer;font-weight:600">✕ Хаах (${view})</button>
    <iframe src="${location.href}" style="width:${w}px;max-width:100%;height:85vh;border:0;border-radius:16px;background:#fff"></iframe>`;
  ov.querySelector("button").onclick = () => ov.remove();
  document.body.appendChild(ov);
}

/* --- My Profile: demo өгөгдөл, засвар LocalStorage-д хадгалагдана --- */
const pName = document.getElementById("pName");
if (pName) {
  const KEY = "biligt-profile";
  const show = d => {
    pName.textContent = d.name;
    document.getElementById("pEmail").textContent = d.email;
    document.getElementById("pPhone").textContent = d.phone;
  };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) show(s); } catch (e) {}
  document.getElementById("editProfile").addEventListener("click", () => {
    const name = prompt("Нэр:", pName.textContent);
    if (name === null) return;
    const email = prompt("И-мэйл:", document.getElementById("pEmail").textContent);
    if (email === null) return;
    const phone = prompt("Утасны дугаар:", document.getElementById("pPhone").textContent);
    if (phone === null) return;
    const d = { name: name.trim() || "Нэргүй", email: email.trim(), phone: phone.trim() };
    show(d);
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
  });
}

