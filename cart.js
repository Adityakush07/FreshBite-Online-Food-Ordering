/* ==========================================================================
   cart.js — only loaded on cart.html
   Renders the cart table from localStorage, handles quantity changes,
   item removal, coupon codes, and calculates the order summary.
   ========================================================================== */

function renderCartPage() {
  const listEl = document.getElementById("cart-items");
  const emptyEl = document.getElementById("cart-empty");
  const layoutEl = document.getElementById("cart-layout");
  if (!listEl) return;

  const cart = getCart();

  if (cart.length === 0) {
    if (layoutEl) layoutEl.style.display = "none";
    if (emptyEl) emptyEl.style.display = "block";
    return;
  }
  if (layoutEl) layoutEl.style.display = "grid";
  if (emptyEl) emptyEl.style.display = "none";

  listEl.innerHTML = cart.map(function (item) {
    const product = getProductById(item.id);
    if (!product) return "";
    return (
      '<div class="cart-item" data-id="' + product.id + '">' +
        '<img src="' + product.image + '" alt="' + product.name + '">' +
        '<div class="cart-item-info">' +
          '<span class="product-cat">' + product.category + '</span>' +
          '<h4>' + product.name + '</h4>' +
          '<span class="price-tag">' + formatPrice(product.price) + '</span>' +
        '</div>' +
        '<div class="qty-control">' +
          '<button class="qty-minus" data-id="' + product.id + '" aria-label="Decrease quantity">\u2212</button>' +
          '<span>' + item.qty + '</span>' +
          '<button class="qty-plus" data-id="' + product.id + '" aria-label="Increase quantity">+</button>' +
        '</div>' +
        '<div>' +
          '<div class="item-total">' + formatPrice(product.price * item.qty) + '</div>' +
          '<button class="remove-link" data-id="' + product.id + '">Remove</button>' +
        '</div>' +
      '</div>'
    );
  }).join("");

  renderSummary();
}

function renderSummary() {
  const cart = getCart();
  const totals = calculateTotals(cart);

  const subtotalEl = document.getElementById("sum-subtotal");
  const discountRow = document.getElementById("sum-discount-row");
  const discountEl = document.getElementById("sum-discount");
  const deliveryEl = document.getElementById("sum-delivery");
  const totalEl = document.getElementById("sum-total");
  const couponMsg = document.getElementById("coupon-applied-msg");
  const checkoutBtn = document.getElementById("go-checkout-btn");

  if (subtotalEl) subtotalEl.textContent = formatPrice(totals.subtotal);
  if (deliveryEl) deliveryEl.textContent = totals.delivery === 0 ? "Free" : formatPrice(totals.delivery);
  if (totalEl) totalEl.textContent = formatPrice(totals.total);

  if (totals.discount > 0) {
    if (discountRow) discountRow.style.display = "flex";
    if (discountEl) discountEl.textContent = "\u2212" + formatPrice(totals.discount);
  } else if (discountRow) {
    discountRow.style.display = "none";
  }

  if (couponMsg) {
    couponMsg.textContent = totals.coupon
      ? "\u2713 \"" + Object.keys(COUPONS).find(function (c) { return COUPONS[c] === totals.coupon; }) + "\" applied \u2014 " + totals.coupon.label
      : "";
  }

  if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;
}

function initCartEvents() {
  const listEl = document.getElementById("cart-items");
  if (listEl) {
    listEl.addEventListener("click", function (e) {
      const id = e.target.dataset.id;
      if (!id) return;
      let cart = getCart();
      const item = cart.find(function (i) { return i.id === id; });

      if (e.target.classList.contains("qty-plus") && item) {
        item.qty += 1;
      } else if (e.target.classList.contains("qty-minus") && item) {
        item.qty -= 1;
        if (item.qty <= 0) cart = cart.filter(function (i) { return i.id !== id; });
      } else if (e.target.classList.contains("remove-link")) {
        cart = cart.filter(function (i) { return i.id !== id; });
        showToast("Item removed from cart", "");
      } else {
        return;
      }
      saveCart(cart);
      renderCartPage();
    });
  }

  const applyBtn = document.getElementById("apply-coupon-btn");
  if (applyBtn) {
    applyBtn.addEventListener("click", function () {
      const input = document.getElementById("coupon-input");
      const code = (input.value || "").trim().toUpperCase();
      if (!code) return;
      const coupon = COUPONS[code];
      if (coupon) {
        saveAppliedCoupon(coupon);
        showToast("Coupon applied: " + coupon.label, "success");
        input.value = "";
      } else {
        showToast("Invalid coupon code", "error");
      }
      renderSummary();
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  renderCartPage();
  initCartEvents();
});
