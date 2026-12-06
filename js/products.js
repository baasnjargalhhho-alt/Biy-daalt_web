/* products.js — Бүтээгдэхүүн, flip card, modal, захиалга, шүүлтүүр солих сануулга, профайл */

/* ===== 1. БҮТЭЭГДЭХҮҮНИЙ ӨГӨГДӨЛ (энд засаж, нэмнэ) ===== */
const IMG_FALLBACK = 'onerror="this.style.opacity=.25"';

const PRODUCTS = [
  {
    id: 1,
    price: 690000,          // ₮ (demo үнэ, жинхэнэ үнээр солино)
    months: 12,             // шүүлтүүр солих давтамж (сараар), 0 = шүүлтүүргүй
    cat: "Агаар цэвэршүүлэгч",
    name: "Вирус вашер агаар цэвэршүүлэгч",
    img: "images/photo01.jpeg",
    short: "Өрөөний агаарыг цэвэршүүлнэ.",
    desc: "Гэр, оффисын агаарыг цэвэр байлгахад зориулсан агаар цэвэршүүлэгч.",
    specs: ["Ангилал: Агаар цэвэршүүлэгч", "Үйлдвэрлэсэн: БНСУ", "Хүргэлт, суурилуулалт үнэгүй"],
    use: "Гэр, оффис, хүүхдийн өрөө"
  },
  {
    id: 2,
    price: 1250000,          // ₮ (demo үнэ, жинхэнэ үнээр солино)
    months: 6,             // шүүлтүүр солих давтамж (сараар), 0 = шүүлтүүргүй
    cat: "Ус цэвэршүүлэгч",
    name: "DWP-220 ус цэвэршүүлэгч төхөөрөмж",
    img: "images/photo02.jpeg",
    short: "Гэр, байгууллагын ус цэвэршүүлэгч.",
    desc: "Крантын усыг ууж болохуйц цэвэр болгодог ус цэвэршүүлэгч төхөөрөмж.",
    specs: ["Ангилал: Ус цэвэршүүлэгч", "Үйлдвэрлэсэн: БНСУ", "Шүүлтүүр солих үйлчилгээтэй"],
    use: "Гэр, оффис, дэлгүүр"
  },
  {
    id: 3,
    price: 1890000,          // ₮ (demo үнэ, жинхэнэ үнээр солино)
    months: 0,             // шүүлтүүр солих давтамж (сараар), 0 = шүүлтүүргүй
    cat: "Автомат суултуур",
    name: "AppleBidet AB-K3814NF бүрэн автомат бидэ суултуур",
    img: "images/photo03.jpeg",
    short: "Бүрэн автомат бидэ суултуур.",
    desc: "Тав тухтай, эрүүл ахуйн шийдэл болох бүрэн автомат бидэ суултуур.",
    specs: ["Брэнд: AppleBidet", "Загвар: AB-K3814NF", "Үйлдвэрлэсэн: БНСУ"],
    use: "Гэр, зочид буудал, эмнэлэг"
  },
  {
    id: 4,
    price: 2450000,          // ₮ (demo үнэ, жинхэнэ үнээр солино)
    months: 6,             // шүүлтүүр солих давтамж (сараар), 0 = шүүлтүүргүй
    cat: "Ус цэвэршүүлэгч",
    name: "Хамгийн ИХ багтаамжтай ус цэвэршүүлэгч",
    img: "images/photo04.jpeg",
    short: "Байгууллагад зориулсан том багтаамж.",
    desc: "Олон хүнтэй байгууллагад тохирсон том багтаамжтай ус цэвэршүүлэгч.",
    specs: ["Ангилал: Ус цэвэршүүлэгч", "Том багтаамж", "Үйлдвэрлэсэн: БНСУ"],
    use: "Байгууллага, сургууль, эмнэлэг"
  },
  {
    id: 5,
    price: 1480000,          // ₮ (demo үнэ, жинхэнэ үнээр солино)
    months: 6,             // шүүлтүүр солих давтамж (сараар), 0 = шүүлтүүргүй
    cat: "Ус цэвэршүүлэгч",
    name: "WaterCare DWP-817S",
    img: "images/photo05.jpeg",
    short: "WaterCare брэндийн ус цэвэршүүлэгч.",
    desc: "WaterCare брэндийн DWP-817S загвартай ус цэвэршүүлэгч төхөөрөмж.",
    specs: ["Брэнд: WaterCare", "Загвар: DWP-817S", "Үйлдвэрлэсэн: БНСУ"],
    use: "Гэр, оффис"
  },
  {
    id: 6,
    price: 1520000,          // ₮ (demo үнэ, жинхэнэ үнээр солино)
    months: 6,             // шүүлтүүр солих давтамж (сараар), 0 = шүүлтүүргүй
    cat: "Ус цэвэршүүлэгч",
    name: "WaterCare DWP-817T",
    img: "images/photo06.jpeg",
    short: "WaterCare брэндийн ус цэвэршүүлэгч.",
    desc: "WaterCare брэндийн DWP-817T загвартай ус цэвэршүүлэгч төхөөрөмж.",
    specs: ["Брэнд: WaterCare", "Загвар: DWP-817T", "Үйлдвэрлэсэн: БНСУ"],
    use: "Гэр, оффис"
  },
  {
    id: 7,
    price: 189000,          // ₮ (demo үнэ, жинхэнэ үнээр солино)
    months: 6,             // шүүлтүүр солих давтамж (сараар), 0 = шүүлтүүргүй
    cat: "Шүүлтүүр",
    name: "Шүүлтүүрийн иж бүрдэл",
    img: "images/photo07.jpeg",
    short: "Товлосон хугацаанд сольдог шүүлтүүр.",
    desc: "Ус цэвэршүүлэгчийн шүүлтүүрийг товлосон хугацаанд сольж өгнө.",
    specs: ["Ангилал: Шүүлтүүр", "Солих үйлчилгээтэй"],
    use: "Бүх төрлийн ус цэвэршүүлэгч"
  }
];

/* ===== 2. ТУСЛАХ ФУНКЦ: үнэ, огноо, LocalStorage ===== */
const ORDERS_KEY = "biligt-orders";
const mnt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "₮";
const pad = n => String(n).padStart(2, "0");
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dots = s => s.replace(/-/g, ".");
const addMonths = (s, m) => { const d = new Date(s); d.setMonth(d.getMonth() + m); return iso(d); };
const daysLeft = s => Math.ceil((new Date(s) - new Date(iso(new Date()))) / 864e5);
const getP = id => PRODUCTS.find(x => x.id === Number(id));
const getOrders = () => { try { return JSON.parse(localStorage.getItem(ORDERS_KEY)) || []; } catch (e) { return []; } };
const saveOrders = a => { try { localStorage.setItem(ORDERS_KEY, JSON.stringify(a)); } catch (e) {} };

/* ===== 3. CARD ҮҮСГЭХ ===== */
const grid = document.getElementById("product-grid");
const filterBox = document.getElementById("filters");
let activeCat = "Бүгд";

function cardHTML(p) {
  return `<div class="product-card" data-id="${p.id}"><div class="card-inner">
    <div class="card-front">
      <span class="heart" title="Хадгалах">♡</span>
      <img src="${p.img}" alt="${p.name}" ${IMG_FALLBACK}>
      <h3>${p.name}</h3><p>${p.short}</p>
      <div class="price">${mnt(p.price)}</div>
      <button class="btn-detail" data-id="${p.id}">Дэлгэрэнгүй</button>
    </div>
    <div class="card-back">
      <h3>${p.name}</h3>
      <ul>${p.specs.map(s => `<li>• ${s}</li>`).join("")}</ul>
      <div class="price">${mnt(p.price)}</div>
      <div class="card-actions">
        <button class="btn-detail" data-id="${p.id}">Дэлгэрэнгүй</button>
        <a class="btn-order" href="order.html?product=${p.id}">Захиалах</a>
      </div>
    </div></div></div>`;
}

function renderProducts() {
  let list = PRODUCTS.filter(p => activeCat === "Бүгд" || p.cat === activeCat);
  const limit = parseInt(grid.dataset.limit);
  if (limit && activeCat === "Бүгд") list = list.slice(0, limit);
  grid.innerHTML = list.map(cardHTML).join("");
  setupFlip();
}

function renderFilters() {
  const cats = ["Бүгд", "Ус цэвэршүүлэгч", "Шүүлтүүр", "Автомат суултуур", "Агаар цэвэршүүлэгч"];
  filterBox.innerHTML = cats.map(c =>
    `<button class="${c === activeCat ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");
}

/* ===== 4. FLIP: hover эргэнэ, холдоход шууд буцна; touch дээр товшиж эргүүлнэ ===== */
function setupFlip() {
  const canHover = window.matchMedia("(hover: hover)").matches;
  grid.querySelectorAll(".product-card").forEach(card => {
    if (canHover) {
      card.addEventListener("mouseenter", () => card.classList.add("flipped"));
      card.addEventListener("mouseleave", () => card.classList.remove("flipped"));
    } else {
      let timer;
      card.addEventListener("click", e => {
        if (e.target.closest(".btn-detail, .btn-order")) return;
        clearTimeout(timer);
        card.classList.toggle("flipped");
        if (card.classList.contains("flipped"))
          timer = setTimeout(() => card.classList.remove("flipped"), 5000);
      });
    }
  });
}

if (grid) {
  renderFilters();
  renderProducts();
  filterBox.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    activeCat = b.dataset.cat; renderFilters(); renderProducts();
  });
  grid.addEventListener("click", e => {
    const h = e.target.closest(".heart");
    if (h) { h.textContent = h.textContent === "♡" ? "♥" : "♡"; e.stopPropagation(); return; }
    const b = e.target.closest(".btn-detail");
    if (b) openModal(Number(b.dataset.id));
  });
}

/* ===== 5. MODAL (products.html#p3 гэж шууд холбоос өгч болно) ===== */
const modal = document.getElementById("modal");
function openModal(id) {
  const p = getP(id);
  if (!modal || !p) return;
  document.getElementById("modalBody").innerHTML = `
    <img src="${p.img}" alt="${p.name}" ${IMG_FALLBACK} class="modal-img">
    <h2>${p.name}</h2>
    <div class="price big">${mnt(p.price)}</div>
    <p>${p.desc}</p>
    <h4>Үндсэн үзүүлэлт</h4>
    <ul>${p.specs.map(s => `<li>• ${s}</li>`).join("")}</ul>
    <h4>Ашиглалтын зориулалт</h4><p>${p.use}</p>
    ${p.months ? `<p class="note">🔔 Шүүлтүүр солих давтамж: ${p.months} сар тутам. Захиалсны дараа профайл дээр сануулна.</p>` : ""}
    <div class="modal-actions">
      <button class="btn btn-outline" data-close>← Буцах</button>
      <a class="btn btn-primary" href="order.html?product=${p.id}">Захиалах</a>
    </div>`;
  modal.hidden = false;
  try { history.replaceState(null, "", "#p" + p.id); } catch (e) {}
}
function closeModal() {
  if (!modal) return;
  modal.hidden = true;
  try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
}
if (modal) {
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal || e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  const m = location.hash.match(/^#p(\d+)$/);
  if (m) openModal(Number(m[1]));
}

/* ===== 6. ЗАХИАЛГЫН ФОРМ (order.html) ===== */
const form = document.getElementById("orderForm");
if (form) {
  const sel = document.getElementById("productSelect");
  PRODUCTS.forEach(p => sel.insertAdjacentHTML("beforeend", `<option value="${p.id}">${p.name} — ${mnt(p.price)}</option>`));
  const pre = new URLSearchParams(location.search).get("product");
  if (pre) sel.value = pre;
  try {                                                  // профайлд хадгалсан мэдээллээр өөрөө бөглөнө
    const pr = JSON.parse(localStorage.getItem("biligt-profile"));
    if (pr) { form.elements.name.value = pr.name || ""; form.elements.phone.value = pr.phone || ""; form.elements.email.value = pr.email || ""; }
  } catch (e) {}

  const totalEl = document.getElementById("orderTotal");
  const updateTotal = () => {
    const p = getP(sel.value), q = parseInt(form.elements.qty.value) || 0;
    totalEl.textContent = p && q > 0 ? mnt(p.price * q) : "0₮";
  };
  sel.addEventListener("change", updateTotal);
  form.elements.qty.addEventListener("input", updateTotal);
  updateTotal();

  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    const f = form.elements;
    const bad = (el, msg) => { el.nextElementSibling.textContent = msg; ok = false; };
    form.querySelectorAll(".err").forEach(s => s.textContent = "");
    if (f.name.value.trim().length < 2) bad(f.name, "Овог, нэрээ бичнэ үү.");
    if (!/^\d{8}$/.test(f.phone.value.trim())) bad(f.phone, "Утасны дугаар 8 оронтой байх ёстой.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim())) bad(f.email, "И-мэйл хаяг буруу байна.");
    if (!f.product.value) bad(f.product, "Бүтээгдэхүүнээ сонгоно уу.");
    if (!(parseInt(f.qty.value) >= 1)) bad(f.qty, "Тоо ширхэг 1-ээс багагүй байна.");
    if (f.address.value.trim().length < 5) bad(f.address, "Хүргэлтийн хаягаа бичнэ үү.");
    if (!ok) return;

    const p = getP(f.product.value), qty = parseInt(f.qty.value), today = iso(new Date());
    const order = {
      oid: Date.now(), productId: p.id, qty, total: p.price * qty, date: today, address: f.address.value.trim(),
      months: p.months, lastChange: today, nextChange: p.months ? addMonths(today, p.months) : null
    };
    saveOrders([order, ...getOrders()]);

    const r = document.getElementById("orderResult");
    r.hidden = false;
    r.innerHTML = `✅ Захиалга хадгалагдлаа: <b>${p.name}</b> × ${qty} = <b>${mnt(order.total)}</b>.
      ${order.nextChange ? `<br>🔔 Шүүлтүүр солих дараагийн хугацаа: <b>${dots(order.nextChange)}</b> — профайл дээр сануулна.` : ""}
      <br><small>Энэ бол Frontend demo тул захиалга компанид бодитоор илгээгдээгүй. Бодит захиалгыг 99186600 дугаараар өгнө үү.</small>
      <p style="margin-top:12px"><a class="btn btn-primary" href="profile.html">Профайл руу очих</a></p>`;
    form.reset(); updateTotal();
  });
}

/* ===== 7. ШҮҮЛТҮҮР СОЛИХ САНУУЛГА (бүх хуудсанд) ===== */
function dueItems() {
  return getOrders().filter(o => o.nextChange && daysLeft(o.nextChange) <= 14);
}
function showReminder() {
  const due = dueItems();
  if (!due.length || sessionStorage.getItem("biligt-remind-off")) return;
  const o = due.sort((a, b) => a.nextChange.localeCompare(b.nextChange))[0], p = getP(o.productId), d = daysLeft(o.nextChange);
  const when = d < 0 ? `${-d} хоногоор хэтэрсэн` : d === 0 ? "өнөөдөр" : `${d} хоногийн дараа`;
  const msg = `${p.name}: шүүлтүүр солих хугацаа ${when} (${dots(o.nextChange)})`;
  const t = document.createElement("div");
  t.className = "remind-toast";
  t.innerHTML = `<span>🔔</span><div><b>Шүүлтүүр солих сануулга</b><br>${msg}</div>
    <a href="profile.html" class="btn-order">Харах</a><button aria-label="Хаах">✕</button>`;
  t.querySelector("button").onclick = () => { t.remove(); try { sessionStorage.setItem("biligt-remind-off", 1); } catch (e) {} };
  document.body.appendChild(t);
  if ("Notification" in window && Notification.permission === "granted" && !sessionStorage.getItem("biligt-notified")) {
    new Notification("Билэгт Ус — шүүлтүүр солих сануулга", { body: msg });
    try { sessionStorage.setItem("biligt-notified", 1); } catch (e) {}
  }
}
setTimeout(showReminder, 1200);

/* ===== 8. ПРОФАЙЛ: авсан бүтээгдэхүүн, шүүлтүүр солих хуваарь ===== */
const orderList = document.getElementById("orderList");
function renderProfile() {
  const orders = getOrders();
  const body = document.getElementById("orderBody"), sched = document.getElementById("schedule");
  body.innerHTML = orders.length ? orders.map(o => {
    const p = getP(o.productId);
    return `<tr><td>${dots(o.date)}</td><td>${p.name}</td><td>${o.qty}</td><td>${mnt(o.total)}</td>
      <td>${o.nextChange ? dots(o.nextChange) : "—"}</td></tr>`;
  }).join("") : `<tr><td colspan="5" class="empty">Одоогоор захиалга алга. <a href="products.html"><b>Бүтээгдэхүүн үзэх →</b></a></td></tr>`;

  const withF = orders.filter(o => o.nextChange);
  sched.innerHTML = withF.length ? withF.map(o => {
    const p = getP(o.productId), d = daysLeft(o.nextChange), total = o.months * 30;
    const pct = Math.max(0, Math.min(100, Math.round((1 - d / total) * 100)));
    const state = d < 0 ? "late" : d <= 14 ? "soon" : "ok";
    const label = d < 0 ? `${-d} хоногоор хэтэрсэн` : d === 0 ? "Өнөөдөр солих өдөр" : `${d} хоног үлдсэн`;
    return `<div class="sch ${state}">
      <img src="${p.img}" alt="" ${IMG_FALLBACK}>
      <div class="sch-body">
        <h4>${p.name}</h4>
        <p>Сүүлд сольсон: ${dots(o.lastChange)} · Дараагийн солилт: <b>${dots(o.nextChange)}</b></p>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <small>${label} · ${o.months} сар тутам</small>
      </div>
      <div class="sch-act">
        <button class="btn-order" data-done="${o.oid}">✔ Сольсон</button>
        <button class="btn-ghost" data-ics="${o.oid}">📅 Календарт нэмэх</button>
      </div></div>`;
  }).join("") : `<p class="empty">Шүүлтүүр солих хуваарь алга. Ус цэвэршүүлэгч захиалахад автоматаар үүснэ.</p>`;
  updateNotifBtn();
}
function updateNotifBtn() {
  const b = document.getElementById("notifBtn"); if (!b) return;
  if (!("Notification" in window)) { b.hidden = true; return; }
  b.textContent = Notification.permission === "granted" ? "🔔 Сануулга идэвхтэй" : "🔔 Браузерийн сануулга асаах";
}
function downloadICS(o) {
  const p = getP(o.productId), d = o.nextChange.replace(/-/g, "");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Bilegt Us//MN", "BEGIN:VEVENT",
    `UID:${o.oid}@bileg.us`, `DTSTAMP:${iso(new Date()).replace(/-/g, "")}T000000Z`,
    `DTSTART;VALUE=DATE:${d}`, `SUMMARY:Шүүлтүүр солих — ${p.name}`,
    "BEGIN:VALARM", "TRIGGER:-P7D", "ACTION:DISPLAY", "DESCRIPTION:Шүүлтүүр солих хугацаа ойртлоо", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "filter-reminder.ics"; a.click();
}
if (orderList) {
  renderProfile();
  orderList.addEventListener("click", e => {
    const done = e.target.closest("[data-done]"), ics = e.target.closest("[data-ics]");
    const orders = getOrders();
    if (done) {
      const o = orders.find(x => x.oid == done.dataset.done), today = iso(new Date());
      o.lastChange = today; o.nextChange = addMonths(today, o.months);
      saveOrders(orders); renderProfile();
    }
    if (ics) downloadICS(orders.find(x => x.oid == ics.dataset.ics));
    if (e.target.id === "notifBtn") Notification.requestPermission().then(updateNotifBtn);
    if (e.target.id === "demoBtn") {                       // танилцуулгад зориулсан жишээ өгөгдөл
      const t = iso(new Date()), ago = m => addMonths(t, -m);
      saveOrders([
        { oid: 1, productId: 5, qty: 1, total: 1480000, date: ago(6), months: 6, lastChange: ago(6), nextChange: addMonths(ago(6), 6) },
        { oid: 2, productId: 7, qty: 2, total: 378000, date: ago(2), months: 6, lastChange: ago(2), nextChange: addMonths(ago(2), 6) },
        { oid: 3, productId: 3, qty: 1, total: 1890000, date: ago(1), months: 0, lastChange: ago(1), nextChange: null }
      ]);
      sessionStorage.removeItem("biligt-remind-off"); renderProfile(); showReminder();
    }
    if (e.target.id === "clearBtn" && confirm("Бүх захиалгыг устгах уу?")) { saveOrders([]); renderProfile(); }
  });
}