/* products.js — Бүтээгдэхүүн, flip card, modal, захиалгын форм */

/* ===== 1. БҮТЭЭГДЭХҮҮНИЙ ӨГӨГДӨЛ (энд засаж, нэмнэ) ===== */

const IMG_FALLBACK = 'onerror="this.style.opacity=.25"';

const PRODUCTS = [
  {
    id: 1,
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
    cat: "Шүүлтүүр",
    name: "Шүүлтүүрийн иж бүрдэл",
    img: "images/photo07.jpeg",
    short: "Товлосон хугацаанд сольдог шүүлтүүр.",
    desc: "Ус цэвэршүүлэгчийн шүүлтүүрийг товлосон хугацаанд сольж өгнө.",
    specs: ["Ангилал: Шүүлтүүр", "Солих үйлчилгээтэй"],
    use: "Бүх төрлийн ус цэвэршүүлэгч"
  }
];

/* Анхаар: specs, desc-ийг bileg.us дээрх жинхэнэ мэдээллээр өөрөө засна уу */


/* ===== 2. CARD ҮҮСГЭХ ===== */
const grid = document.getElementById("product-grid");
const filterBox = document.getElementById("filters");
let activeCat = "Бүгд";

function cardHTML(p) {
  return `<div class="product-card" data-id="${p.id}"><div class="card-inner">
    <div class="card-front">
          <span class="heart" title="Хадгалах">♡</span>
      <img src="${p.img}" alt="${p.name}" ${IMG_FALLBCK}>
      <h3>${p.name}</h3><p>${p.short}</p>
      <button class="btn-detail" data-id="${p.id}">Дэлгэрэнгүй</button>
    </div>
    <div class="card-back">
      <h3>${p.name}</h3>
      <ul>${p.specs.map(s => `<li>• ${s}</li>`).join("")}</ul>
      <p>${p.short}</p>
      <button class="btn-detail" data-id="${p.id}">Дэлгэрэнгүй</button>
    </div></div></div>`;
}

function renderProducts() {
  let list = PRODUCTS.filter(p => activeCat === "Бүгд" || p.cat === activeCat);
  const limit = parseInt(grid.dataset.limit);              // нүүр хуудсанд 6 хүртэл
  if (limit && activeCat === "Бүгд") list = list.slice(0, limit);
  grid.innerHTML = list.map(cardHTML).join("");
  setupFlip();
}

function renderFilters() {
    const cats = ["Бүгд", "Ус цэвэршүүлэгч", "Шүүлтүүр", "Автомат суултуур", "Агаар цэвэршүүлэгч"];
  filterBox.innerHTML = cats.map(c =>
    `<button class="${c === activeCat ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");
}


/* ===== 3. FLIP: хулгана очиход эргэнэ, холдоход шууд буцна ===== */
function setupFlip() {
  const canHover = window.matchMedia("(hover: hover)").matches;   // false бол утас/таблет
  grid.querySelectorAll(".product-card").forEach(card => {
    if (canHover) {
      card.addEventListener("mouseenter", () => card.classList.add("flipped"));
      card.addEventListener("mouseleave", () => card.classList.remove("flipped"));
    } else {                                                       // touch: товшиход эргэнэ
      let timer;
      card.addEventListener("click", e => {
        if (e.target.closest(".btn-detail")) return;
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
    if (h) { h.textContent = h.textContent === "♡" ? "♥" : "♡"; e.stopPropagation(); }
  });
}

/* ===== 4. MODAL ===== */
const modal = document.getElementById("modal");
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!modal || !p) return;
  document.getElementById("modalBody").innerHTML = `
    <img src="${p.img}" alt="${p.name}" ${IMG_FALLBACK} style="border-radius:12px;margin-bottom:14px">
    <h2>${p.name}</h2><p>${p.desc}</p>
    <h4 style="margin-top:12px">Үндсэн үзүүлэлт</h4>
    <ul>${p.specs.map(s => `<li>• ${s}</li>`).join("")}</ul>
    <h4 style="margin-top:12px">Ашиглалтын зориулалт</h4><p>${p.use}</p>
    <p style="margin-top:16px"><a class="btn btn-primary" href="order.html?product=${p.id}">Захиалах</a></p>`;
  modal.hidden = false;
}
function closeModal() { if (modal) modal.hidden = true; }

if (modal) {
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
}
if (grid) {
  grid.addEventListener("click", e => {          // "Дэлгэрэнгүй" товч
    const b = e.target.closest(".btn-detail");
    if (b) openModal(parseInt(b.dataset.id));
  });
}

/* ===== 5. ЗАХИАЛГЫН ФОРМ (order.html) ===== */
const form = document.getElementById("orderForm");
if (form) {
  const sel = document.getElementById("productSelect");
  PRODUCTS.forEach(p => sel.insertAdjacentHTML("beforeend", `<option value="${p.id}">${p.name}</option>`));
  const pre = new URLSearchParams(location.search).get("product");   // "Захиалах" товчоос ирсэн бүтээгдэхүүн
  if (pre) sel.value = pre;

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

    const r = document.getElementById("orderResult");
    r.hidden = false;
    r.innerHTML = "✅ Мэдээлэл зөв байна. <b>Энэ бол Frontend demo тул захиалга бодитоор илгээгдээгүй.</b> Бодит захиалгыг 99186600 дугаараар өгнө үү.";
    form.reset();
  });
}