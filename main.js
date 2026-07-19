/* ==========================================================================
   main.js
   Loaded on EVERY page. Contains:
     - localStorage helpers for cart & wishlist (shared "database")
     - toast notification system
     - mobile navbar toggle
     - reusable product card renderer
     - homepage-only rendering (guarded by checking the element exists)
   ========================================================================== */

const CART_KEY = "freshbite_cart";
const WISHLIST_KEY = "freshbite_wishlist";
const COUPON_KEY = "freshbite_coupon";
const ORDER_KEY = "freshbite_last_order";

/* ---------------- Storage helpers ---------------- */

function getCart() {
  const data = localStorage.getItem(CART_KEY);
  return data ? JSON.parse(data) : [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateNavBadges();
}

function getWishlist() {
  const data = localStorage.getItem(WISHLIST_KEY);
  return data ? JSON.parse(data) : [];
}

function saveWishlist(list) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
  updateNavBadges();
}

function getAppliedCoupon() {
  const data = localStorage.getItem(COUPON_KEY);
  return data ? JSON.parse(data) : null;
}

function saveAppliedCoupon(coupon) {
  if (coupon) {
    localStorage.setItem(COUPON_KEY, JSON.stringify(coupon));
  } else {
    localStorage.removeItem(COUPON_KEY);
  }
}

function getProductById(id) {
  return PRODUCTS.find(function (p) { return p.id === id; });
}

function formatPrice(num) {
  return "\u20b9" + Number(num).toFixed(0);
}

/* ---------------- Cart actions (used across pages) ---------------- */

function addToCart(id, qty) {
  qty = qty || 1;
  const cart = getCart();
  const existing = cart.find(function (item) { return item.id === id; });
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: id, qty: qty });
  }
  saveCart(cart);
  const product = getProductById(id);
  showToast((product ? product.name : "Item") + " added to cart", "success");
}

function toggleWishlist(id) {
  let list = getWishlist();
  const product = getProductById(id);
  if (list.includes(id)) {
    list = list.filter(function (item) { return item !== id; });
    showToast((product ? product.name : "Item") + " removed from wishlist", "");
  } else {
    list.push(id);
    showToast((product ? product.name : "Item") + " added to wishlist", "success");
  }
  saveWishlist(list);
  document.querySelectorAll('.wishlist-btn[data-id="' + id + '"]').forEach(function (btn) {
    btn.classList.toggle("active", list.includes(id));
  });
}

/* ---------------- Toasts ---------------- */

function showToast(message, type) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast" + (type ? " " + type : "");
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(function () {
    toast.classList.add("hide");
    setTimeout(function () { toast.remove(); }, 250);
  }, 2600);
}

/* ---------------- Navbar ---------------- */

function updateNavBadges() {
  const cart = getCart();
  const wishlist = getWishlist();
  const cartCount = cart.reduce(function (sum, item) { return sum + item.qty; }, 0);

  document.querySelectorAll("#cart-count").forEach(function (el) {
    el.textContent = cartCount;
    el.style.display = cartCount > 0 ? "flex" : "none";
  });
  document.querySelectorAll("#wishlist-count").forEach(function (el) {
    el.textContent = wishlist.length;
    el.style.display = wishlist.length > 0 ? "flex" : "none";
  });
}

function initNavToggle() {
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", function () {
    links.classList.toggle("open");
    const isOpen = links.classList.contains("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    toggle.textContent = isOpen ? "\u2715" : "\u2630";
  });
}

function markActiveNavLink() {
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (link) {
    const href = link.getAttribute("href");
    if (href === current) link.classList.add("active");
  });
}

/* ---------------- Order totals (shared by cart.js and checkout.js) ---------------- */

function calculateTotals(cartItems) {
  const subtotal = cartItems.reduce(function (sum, item) {
    const product = getProductById(item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  const coupon = getAppliedCoupon();
  let discount = 0;
  let delivery = subtotal > 0 ? DELIVERY_FEE : 0;

  if (coupon && subtotal > 0) {
    if (coupon.type === "percent") discount = Math.round(subtotal * (coupon.value / 100));
    if (coupon.type === "flat") discount = Math.min(coupon.value, subtotal);
    if (coupon.type === "shipping") delivery = 0;
  }

  const total = Math.max(subtotal - discount + delivery, 0);
  return { subtotal: subtotal, discount: discount, delivery: delivery, total: total, coupon: coupon };
}

/* ---------------- Reusable product card ---------------- */

function productCardHTML(product) {
  const wishlist = getWishlist();
  const isWished = wishlist.includes(product.id);
  const stars = "\u2605".repeat(Math.round(product.rating));
  return (
    '<article class="product-card" data-id="' + product.id + '">' +
      '<div class="product-thumb">' +
        (product.badge ? '<span class="product-badge">' + product.badge + '</span>' : '') +
        '<button class="wishlist-btn' + (isWished ? ' active' : '') + '" data-id="' + product.id + '" title="Toggle wishlist" aria-label="Toggle wishlist">' + (isWished ? '\u2764' : '\u2661') + '</button>' +
        '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy">' +
      '</div>' +
      '<div class="product-body">' +
        '<span class="product-cat">' + product.category + '</span>' +
        '<h3>' + product.name + '</h3>' +
        '<p class="product-desc">' + product.description + '</p>' +
        '<span class="product-rating">' + stars + ' ' + product.rating + '</span>' +
        '<div class="product-footer">' +
          '<span class="price-tag">' + formatPrice(product.price) + '</span>' +
          '<button class="btn btn-dark btn-sm add-cart-btn" data-id="' + product.id + '">Add to cart</button>' +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

/* Delegate clicks for add-to-cart / wishlist buttons rendered dynamically */
function bindProductGridEvents(container) {
  container.addEventListener("click", function (e) {
    const cartBtn = e.target.closest(".add-cart-btn");
    if (cartBtn) {
      addToCart(cartBtn.dataset.id, 1);
      return;
    }
    const wishBtn = e.target.closest(".wishlist-btn");
    if (wishBtn) {
      toggleWishlist(wishBtn.dataset.id);
      return;
    }
  });
}

/* ==========================================================================
   Homepage-only rendering
   These functions run only if the relevant container exists on the page,
   so this same main.js file is safe to load on every page.
   ========================================================================== */

function renderHomepage() {
  const featuredGrid = document.getElementById("featured-grid");
  if (featuredGrid) {
    const featured = PRODUCTS.filter(function (p) { return p.badge === "Bestseller"; }).slice(0, 4);
    featuredGrid.innerHTML = featured.map(productCardHTML).join("");
    bindProductGridEvents(featuredGrid);
  }

  const categoryStrip = document.getElementById("home-category-strip");
  if (categoryStrip) {
    const categories = [
      { name: "Burgers", emoji: "\ud83c\udf54" },
      { name: "Pizza", emoji: "\ud83c\udf55" },
      { name: "Pasta", emoji: "\ud83c\udf5d" },
      { name: "Salads", emoji: "\ud83e\udd57" },
      { name: "Desserts", emoji: "\ud83c\udf70" },
      { name: "Beverages", emoji: "\ud83e\udd64" },
      { name: "Sides", emoji: "\ud83c\udf5f" }
    ];
    categoryStrip.innerHTML = categories.map(function (c) {
      return '<a class="category-pill" href="menu.html?category=' + encodeURIComponent(c.name) + '">' +
        '<span class="emoji">' + c.emoji + '</span> ' + c.name +
      '</a>';
    }).join("");
  }

  const reviewGrid = document.getElementById("review-grid");
  if (reviewGrid) {
    reviewGrid.innerHTML = REVIEWS.map(function (r) {
      return '<div class="review-card">' +
        '<div class="review-stars">' + "\u2605".repeat(r.rating) + "\u2606".repeat(5 - r.rating) + '</div>' +
        '<p>\u201c' + r.text + '\u201d</p>' +
        '<div class="review-name">' + r.name + '</div>' +
      '</div>';
    }).join("");
  }
}

/* ==========================================================================
   Menu page rendering (menu.html)
   Lives here rather than a separate file because the required project
   structure only lists main.js, cart.js, checkout.js and wishlist.js.
   ========================================================================== */

const MENU_CATEGORIES = [
  { name: "All", emoji: "\ud83c\udf7d\ufe0f" },
  { name: "Burgers", emoji: "\ud83c\udf54" },
  { name: "Pizza", emoji: "\ud83c\udf55" },
  { name: "Pasta", emoji: "\ud83c\udf5d" },
  { name: "Salads", emoji: "\ud83e\udd57" },
  { name: "Desserts", emoji: "\ud83c\udf70" },
  { name: "Beverages", emoji: "\ud83e\udd64" },
  { name: "Sides", emoji: "\ud83c\udf5f" }
];

let menuState = { category: "All", search: "", sort: "default" };

function getFilteredProducts() {
  let list = PRODUCTS.slice();

  if (menuState.category !== "All") {
    list = list.filter(function (p) { return p.category === menuState.category; });
  }
  if (menuState.search.trim()) {
    const q = menuState.search.trim().toLowerCase();
    list = list.filter(function (p) {
      return p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    });
  }
  if (menuState.sort === "price-asc") list.sort(function (a, b) { return a.price - b.price; });
  if (menuState.sort === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
  if (menuState.sort === "rating") list.sort(function (a, b) { return b.rating - a.rating; });

  return list;
}

function renderMenuGrid() {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;
  const list = getFilteredProducts();

  const resultCount = document.getElementById("menu-result-count");
  if (resultCount) resultCount.textContent = list.length + (list.length === 1 ? " item" : " items");

  grid.innerHTML = list.length
    ? list.map(productCardHTML).join("")
    : '<div class="no-results"><h3>No dishes match your search</h3><p>Try a different keyword or clear the category filter.</p></div>';
}

function renderMenuCategoryPills() {
  const strip = document.getElementById("menu-category-strip");
  if (!strip) return;
  strip.innerHTML = MENU_CATEGORIES.map(function (c) {
    return '<button type="button" class="category-pill' + (c.name === menuState.category ? ' active' : '') + '" data-category="' + c.name + '">' +
      '<span class="emoji">' + c.emoji + '</span> ' + c.name +
    '</button>';
  }).join("");
}

function initMenuPage() {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const categoryFromUrl = params.get("category");
  if (categoryFromUrl && MENU_CATEGORIES.some(function (c) { return c.name === categoryFromUrl; })) {
    menuState.category = categoryFromUrl;
  }

  renderMenuCategoryPills();
  renderMenuGrid();
  bindProductGridEvents(grid);

  const strip = document.getElementById("menu-category-strip");
  if (strip) {
    strip.addEventListener("click", function (e) {
      const btn = e.target.closest(".category-pill");
      if (!btn) return;
      menuState.category = btn.dataset.category;
      renderMenuCategoryPills();
      renderMenuGrid();
    });
  }

  const searchInput = document.getElementById("menu-search");
  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      menuState.search = e.target.value;
      renderMenuGrid();
    });
  }

  const sortSelect = document.getElementById("menu-sort");
  if (sortSelect) {
    sortSelect.addEventListener("change", function (e) {
      menuState.sort = e.target.value;
      renderMenuGrid();
    });
  }
}

/* ==========================================================================
   Order success page (order-success.html)
   ========================================================================== */

function renderOrderSuccess() {
  const wrap = document.getElementById("order-summary");
  if (!wrap) return;

  const data = localStorage.getItem(ORDER_KEY);
  if (!data) {
    window.location.href = "index.html";
    return;
  }
  const order = JSON.parse(data);
  const paymentLabels = { cod: "Cash on Delivery", card: "Credit / Debit Card", upi: "UPI" };

  document.getElementById("order-id").textContent = order.id;
  const nameInline = document.getElementById("order-name-inline");
  if (nameInline && order.customer.name) {
    nameInline.textContent = ", " + order.customer.name.split(" ")[0];
  }
  document.getElementById("order-name").textContent = order.customer.name;
  document.getElementById("order-address").textContent =
    order.customer.address + ", " + order.customer.city + " - " + order.customer.pincode;
  document.getElementById("order-payment").textContent = paymentLabels[order.payment] || order.payment;

  wrap.innerHTML = order.items.map(function (item) {
    return '<div class="summary-row"><span>' + item.name + ' &times; ' + item.qty + '</span><span>' + formatPrice(item.price * item.qty) + '</span></div>';
  }).join("") +
  '<div class="summary-row" style="border-top:1px dashed var(--color-line); padding-top:14px; margin-top:10px;"><span>Subtotal</span><span>' + formatPrice(order.totals.subtotal) + '</span></div>' +
  (order.totals.discount > 0 ? '<div class="summary-row"><span>Discount</span><span class="discount">\u2212' + formatPrice(order.totals.discount) + '</span></div>' : '') +
  '<div class="summary-row"><span>Delivery</span><span>' + (order.totals.delivery === 0 ? "Free" : formatPrice(order.totals.delivery)) + '</span></div>' +
  '<div class="summary-row total"><span>Total paid</span><span>' + formatPrice(order.totals.total) + '</span></div>';
}

/* ---------------- Init on every page ---------------- */

document.addEventListener("DOMContentLoaded", function () {
  initNavToggle();
  markActiveNavLink();
  updateNavBadges();
  renderHomepage();
  initMenuPage();
  renderOrderSuccess();
});
