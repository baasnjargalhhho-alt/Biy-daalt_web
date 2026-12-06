
/* Bilegt Us - Saved Products & Likes */

(() => {
  "use strict";

  const SAVED_KEY = "bilegtus_saved_products";
  const LIKES_KEY = "bilegtus_product_likes";

  function read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }

  function write(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  // GET SAVED PRODUCTS

  function getSaved() {
    return read(SAVED_KEY, []);
  }

  // SAVE / REMOVE PRODUCT

  function toggleSaved(id) {
    id = String(id);

    let saved = getSaved();

    if (saved.includes(id)) {
      saved = saved.filter(item => item !== id);
    } else {
      saved.push(id);
    }

    write(SAVED_KEY, saved);

    updateSavedButtons();
    updateSavedCount();
    renderSavedProducts();

    return saved.includes(id);
  }

  function updateSavedButtons() {
    document.querySelectorAll("[data-save-product]").forEach(button => {
      const id = button.dataset.productId ||
        button.closest("[data-product-id]")?.dataset.productId;

      if (!id) return;

      const saved = getSaved().includes(String(id));

      button.textContent = saved ? "♥" : "♡";
      button.classList.toggle("is-saved", saved);
      button.setAttribute("aria-pressed", String(saved));
    });
  }

  function updateSavedCount() {
    document.querySelectorAll("[data-saved-count]").forEach(element => {
      element.textContent = getSaved().length;
    });
  }

  // LIKE SYSTEM

  function getLikes() {
    return read(LIKES_KEY, {});
  }

  function toggleLike(id) {
    id = String(id);

    const likes = getLikes();

    const item = likes[id] || {
      count: 0,
      liked: false
    };

    item.liked = !item.liked;

    item.count = Math.max(
      0,
      item.count + (item.liked ? 1 : -1)
    );

    likes[id] = item;

    write(LIKES_KEY, likes);

    updateLikeButtons();
    renderPopularProducts();

    return item;
  }

  function updateLikeButtons() {
    const likes = getLikes();

    document.querySelectorAll("[data-like-product]").forEach(button => {
      const id = button.dataset.productId ||
        button.closest("[data-product-id]")?.dataset.productId;

      if (!id) return;

      const item = likes[id] || {
        count: 0,
        liked: false
      };

      button.textContent =
        `${item.liked ? "♥" : "♡"} ${item.count}`;

      button.classList.toggle("is-liked", item.liked);
    });
  }

  // SAVED PRODUCTS DISPLAY

  function renderSavedProducts() {
    const container = document.querySelector("[data-saved-products]");

    if (!container) return;

    const saved = getSaved();

    const cards = [
      ...document.querySelectorAll("[data-product-id]")
    ];

    const selected = saved.map(id =>
      cards.find(card => card.dataset.productId === id)
    ).filter(Boolean);

    if (!selected.length) {
      container.innerHTML =
        "<p>Хадгалсан бүтээгдэхүүн байхгүй байна.</p>";
      return;
    }

    container.innerHTML = "";

    selected.forEach(card => {
      container.appendChild(card.cloneNode(true));
    });
  }

  // POPULAR PRODUCTS

  function renderPopularProducts() {
    const container = document.querySelector("[data-popular-products]");

    if (!container) return;

    const likes = getLikes();

    const cards = [
      ...document.querySelectorAll("[data-product-id]")
    ];

    const popular = cards.map(card => ({
      card,
      id: card.dataset.productId,
      count: likes[card.dataset.productId]?.count || 0
    }))
    .sort((a, b) =>
      b.count - a.count || a.id.localeCompare(b.id)
    )
    .filter(item => item.count > 0)
    .slice(0, 4);

    container.innerHTML = "";

    popular.forEach(item => {
      const card = item.card.cloneNode(true);

      const badge = document.createElement("span");
      badge.textContent = "POPULAR";
      badge.className = "popular-badge";

      card.prepend(badge);

      container.appendChild(card);
    });

    if (!popular.length) {
      container.innerHTML =
        "<p>Онцлох бүтээгдэхүүн одоогоор алга.</p>";
    }
  }

  // BUTTON EVENTS

  document.addEventListener("click", event => {
    const saveButton = event.target.closest("[data-save-product]");

    if (saveButton) {
      event.preventDefault();

      const id = saveButton.dataset.productId ||
        saveButton.closest("[data-product-id]")?.dataset.productId;

      if (id) toggleSaved(id);

      return;
    }

    const likeButton = event.target.closest("[data-like-product]");

    if (likeButton) {
      event.preventDefault();

      const id = likeButton.dataset.productId ||
        likeButton.closest("[data-product-id]")?.dataset.productId;

      if (id) toggleLike(id);
    }
  });

  // INITIALIZE

  function init() {
    updateSavedButtons();
    updateLikeButtons();
    updateSavedCount();
    renderSavedProducts();
    renderPopularProducts();
  }

  window.BilegtUsSavedLikes = {
    getSaved,
    toggleSaved,
    getLikes,
    toggleLike,
    renderSavedProducts,
    renderPopularProducts
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
