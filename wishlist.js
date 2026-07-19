/* ==========================================================================
   wishlist.js — only loaded on wishlist.html
   ========================================================================== */

function renderWishlistPage() {
  const grid = document.getElementById("wishlist-grid");
  const emptyEl = document.getElementById("wishlist-empty");
  if (!grid) return;

  const wishlist = getWishlist();
  const products = wishlist.map(getProductById).filter(Boolean);

  if (products.length === 0) {
    grid.style.display = "none";
    if (emptyEl) emptyEl.style.display = "block";
    return;
  }
  grid.style.display = "grid";
  if (emptyEl) emptyEl.style.display = "none";

  grid.innerHTML = products.map(productCardHTML).join("");
}

function initWishlistEvents() {
  const grid = document.getElementById("wishlist-grid");
  if (!grid) return;
  grid.addEventListener("click", function (e) {
    const cartBtn = e.target.closest(".add-cart-btn");
    if (cartBtn) {
      addToCart(cartBtn.dataset.id, 1);
      return;
    }
    const wishBtn = e.target.closest(".wishlist-btn");
    if (wishBtn) {
      toggleWishlist(wishBtn.dataset.id);
      renderWishlistPage();
      return;
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  renderWishlistPage();
  initWishlistEvents();
});
