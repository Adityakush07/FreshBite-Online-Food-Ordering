/* ==========================================================================
   checkout.js — only loaded on checkout.html
   ========================================================================== */

function renderCheckoutSummary() {
  const listEl = document.getElementById("checkout-items");
  if (!listEl) return;

  const cart = getCart();

  if (cart.length === 0) {
    window.location.href = "cart.html";
    return;
  }

  listEl.innerHTML = cart.map(function (item) {
    const product = getProductById(item.id);
    if (!product) return "";
    return (
      '<div class="summary-row">' +
        '<span>' + product.name + ' &times; ' + item.qty + '</span>' +
        '<span>' + formatPrice(product.price * item.qty) + '</span>' +
      '</div>'
    );
  }).join("");

  const totals = calculateTotals(cart);
  document.getElementById("checkout-subtotal").textContent = formatPrice(totals.subtotal);
  document.getElementById("checkout-delivery").textContent = totals.delivery === 0 ? "Free" : formatPrice(totals.delivery);
  document.getElementById("checkout-total").textContent = formatPrice(totals.total);

  const discountRow = document.getElementById("checkout-discount-row");
  if (totals.discount > 0) {
    discountRow.style.display = "flex";
    document.getElementById("checkout-discount").textContent = "\u2212" + formatPrice(totals.discount);
  } else {
    discountRow.style.display = "none";
  }
}

/* ---------------- Payment method selector ---------------- */

function initPaymentOptions() {
  const options = document.querySelectorAll(".payment-option");
  const cardFields = document.getElementById("card-fields");

  options.forEach(function (option) {
    option.addEventListener("click", function () {
      options.forEach(function (o) { o.classList.remove("selected"); });
      option.classList.add("selected");
      const radio = option.querySelector('input[type="radio"]');
      radio.checked = true;

      if (cardFields) {
        cardFields.classList.toggle("show", radio.value === "card");
      }
    });
  });
}

/* ---------------- Validation helpers ---------------- */

function setFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const wrapper = field.closest(".field");
  const errorEl = wrapper.querySelector(".field-error");
  if (message) {
    wrapper.classList.add("has-error");
    errorEl.textContent = message;
  } else {
    wrapper.classList.remove("has-error");
    errorEl.textContent = "";
  }
  return !message;
}

function validateCheckoutForm() {
  let valid = true;

  const name = document.getElementById("full-name");
  valid = setFieldError("full-name", name.value.trim().length < 2 ? "Enter your full name" : "") && valid;

  const email = document.getElementById("email");
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  valid = setFieldError("email", emailOk ? "" : "Enter a valid email address") && valid;

  const phone = document.getElementById("phone");
  const phoneOk = /^[0-9]{10}$/.test(phone.value.trim());
  valid = setFieldError("phone", phoneOk ? "" : "Enter a 10-digit phone number") && valid;

  const address = document.getElementById("address");
  valid = setFieldError("address", address.value.trim().length < 6 ? "Enter your full delivery address" : "") && valid;

  const city = document.getElementById("city");
  valid = setFieldError("city", city.value.trim().length < 2 ? "Enter your city" : "") && valid;

  const pincode = document.getElementById("pincode");
  const pinOk = /^[0-9]{5,6}$/.test(pincode.value.trim());
  valid = setFieldError("pincode", pinOk ? "" : "Enter a valid pincode") && valid;

  const paymentSelected = document.querySelector('input[name="payment"]:checked');
  if (!paymentSelected) {
    showToast("Please choose a payment method", "error");
    valid = false;
  }

  if (paymentSelected && paymentSelected.value === "card") {
    const cardNumber = document.getElementById("card-number");
    const cardOk = /^[0-9\s]{12,19}$/.test(cardNumber.value.trim());
    valid = setFieldError("card-number", cardOk ? "" : "Enter a valid card number") && valid;

    const expiry = document.getElementById("card-expiry");
    const expOk = /^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(expiry.value.trim());
    valid = setFieldError("card-expiry", expOk ? "" : "Use MM/YY format") && valid;

    const cvv = document.getElementById("card-cvv");
    const cvvOk = /^[0-9]{3,4}$/.test(cvv.value.trim());
    valid = setFieldError("card-cvv", cvvOk ? "" : "Enter a valid CVV") && valid;
  }

  return valid;
}

/* ---------------- Order submission ---------------- */

function generateOrderId() {
  const rand = Math.floor(Math.random() * 90000) + 10000;
  return "FB" + Date.now().toString().slice(-6) + rand;
}

function submitOrder(e) {
  e.preventDefault();
  if (!validateCheckoutForm()) {
    showToast("Please fix the highlighted fields", "error");
    return;
  }

  const cart = getCart();
  const totals = calculateTotals(cart);
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

  const order = {
    id: generateOrderId(),
    date: new Date().toISOString(),
    items: cart.map(function (item) {
      const product = getProductById(item.id);
      return { name: product.name, qty: item.qty, price: product.price };
    }),
    customer: {
      name: document.getElementById("full-name").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      address: document.getElementById("address").value.trim(),
      city: document.getElementById("city").value.trim(),
      pincode: document.getElementById("pincode").value.trim(),
      notes: document.getElementById("notes") ? document.getElementById("notes").value.trim() : ""
    },
    payment: paymentMethod,
    totals: totals
  };

  localStorage.setItem(ORDER_KEY, JSON.stringify(order));
  saveCart([]);
  saveAppliedCoupon(null);

  window.location.href = "order-success.html";
}

document.addEventListener("DOMContentLoaded", function () {
  renderCheckoutSummary();
  initPaymentOptions();
  const form = document.getElementById("checkout-form");
  if (form) form.addEventListener("submit", submitOrder);
});
