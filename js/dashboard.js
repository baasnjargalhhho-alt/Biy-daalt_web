
/* Bilegt Us - Dashboard Demo */

(() => {
  "use strict";

  const KEYS = {
    products: "bilegtus_products",
    orders: "bilegtus_orders",
    replacements: "bilegtus_replacements"
  };

  const read = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  };

  const write = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  // PRODUCT MANAGEMENT

  function saveProduct(product) {
    const products = read(KEYS.products);

    const id = product.id || Date.now().toString();

    const index = products.findIndex(p => String(p.id) === String(id));

    if (index >= 0) {
      products[index] = { ...products[index], ...product, id };
    } else {
      products.unshift({ ...product, id });
    }

    write(KEYS.products, products);
    renderProducts();
  }

  function deleteProduct(id) {
    const products = read(KEYS.products)
      .filter(p => String(p.id) !== String(id));

    write(KEYS.products, products);
    renderProducts();
  }

  function renderProducts() {
    const container = document.querySelector("[data-admin-products]");
    if (!container) return;

    const products = read(KEYS.products);

    if (!products.length) {
      container.innerHTML = "<p>Бүтээгдэхүүн байхгүй байна.</p>";
      return;
    }

    container.innerHTML = products.map(p => `
      <div class="dashboard-product">
        <h3>${p.name}</h3>
        <p>${Number(p.price).toLocaleString()}₮</p>
        <button data-delete-product="${p.id}">
          Устгах
        </button>
      </div>
    `).join("");
  }

  // ORDER MANAGEMENT

  function updateOrderStatus(id, status) {
    const orders = read(KEYS.orders);

    const order = orders.find(o => String(o.id) === String(id));

    if (!order) return;

    order.status = status;

    write(KEYS.orders, orders);
    renderOrders();
  }

  function renderOrders() {
    const container = document.querySelector(
      "[data-admin-orders], [data-customer-orders]"
    );

    if (!container) return;

    const orders = read(KEYS.orders);

    container.innerHTML = orders.map(o => `
      <div class="dashboard-order">
        <strong>Захиалга #${o.id}</strong>
        <p>${o.customerName || "Хэрэглэгч"}</p>
        <p>${o.status || "Pending"}</p>

        ${container.hasAttribute("data-admin-orders") ? `
          <select data-order-status="${o.id}">
            ${["Pending","Confirmed","Processing","Delivering","Completed","Cancelled"]
              .map(s => `<option ${o.status === s ? "selected" : ""}>${s}</option>`)
              .join("")}
          </select>
        ` : ""}
      </div>
    `).join("") || "<p>Захиалга байхгүй.</p>";
  }

  // FILTER REPLACEMENT CALENDAR

  function renderCalendar() {
    const container = document.querySelector(
      "[data-replacement-calendar]"
    );

    if (!container) return;

    const records = read(KEYS.replacements);

    container.innerHTML = records.map(r => `
      <div class="replacement-item status-${r.status}">
        <h3>${r.customerName}</h3>
        <p>${r.productName || ""}</p>
        <p>Солих огноо: ${r.dueDate || ""}</p>
        <p>
          ${r.status === "changed" ? "Сольсон" : "Солиогүй"}
        </p>

        <button data-replacement-done="${r.id}">
          Сольсон гэж тэмдэглэх
        </button>
      </div>
    `).join("") || "<p>Хуваарь байхгүй.</p>";
  }

  function markReplacementDone(id) {
    const records = read(KEYS.replacements);

    const item = records.find(r => String(r.id) === String(id));

    if (!item) return;

    item.status = "changed";
    item.changedAt = new Date().toISOString();

    write(KEYS.replacements, records);
    renderCalendar();
  }

  // EVENT LISTENERS

  document.addEventListener("click", event => {
    const deleteButton = event.target.closest("[data-delete-product]");

    if (deleteButton) {
      const id = deleteButton.dataset.deleteProduct;

      if (confirm("Бүтээгдэхүүнийг устгах уу?")) {
        deleteProduct(id);
      }
    }

    const doneButton = event.target.closest("[data-replacement-done]");

    if (doneButton) {
      markReplacementDone(doneButton.dataset.replacementDone);
    }
  });

  document.addEventListener("change", event => {
    const select = event.target.closest("[data-order-status]");

    if (select) {
      updateOrderStatus(select.dataset.orderStatus, select.value);
    }
  });

  window.BilegtUsDashboard = {
    saveProduct,
    deleteProduct,
    updateOrderStatus,
    renderProducts,
    renderOrders,
    renderCalendar
  };

  function init() {
    renderProducts();
    renderOrders();
    renderCalendar();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();

<script src="js/dashboard.js"></script>