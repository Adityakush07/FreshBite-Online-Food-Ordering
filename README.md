# FreshBite — Online Food Ordering

**Task ID:** WD-EC-001 · **Industry:** Food & Restaurant · **Type:** E-commerce food ordering website

A fully static food ordering website built with plain **HTML, CSS and vanilla JavaScript** — no frameworks, no build tools, no backend. All "database" behavior (cart, wishlist, orders) is handled with the browser's `localStorage`, so the entire site works by simply opening `index.html`, and deploys as-is to GitHub Pages, Netlify, or Vercel.

## Features

- Responsive navigation bar with mobile hamburger menu
- Home page with hero banner, category shortcuts, bestsellers and reviews
- Full menu page with live search, category filters and sorting
- Add to cart, increase/decrease quantity, remove item
- Wishlist (heart icon) with a dedicated wishlist page
- Customer reviews section
- Special offers banner with coupon codes (`FRESH10`, `WELCOME50`, `FREESHIP`)
- Checkout form with validation and simulated payment methods (Cash on Delivery / Card / UPI)
- Order confirmation page with a generated order ID and full order summary
- Toast notifications for cart/wishlist/coupon actions
- Footer with contact details on every page
- Fully responsive down to small mobile screens

## Folder structure

```
FreshBite/
├── index.html          Home page
├── menu.html            Full menu with search & filters
├── cart.html            Shopping cart
├── checkout.html        Delivery form + payment simulation
├── wishlist.html        Saved items
├── order-success.html   Order confirmation
├── css/
│   └── style.css        Single shared stylesheet
├── js/
│   ├── products.js       Menu data, reviews, coupons
│   ├── main.js           Shared logic: navbar, toasts, homepage & menu rendering
│   ├── cart.js           Cart page logic
│   ├── checkout.js       Checkout form & order creation
│   └── wishlist.js       Wishlist page logic
├── images/               (empty — all images are linked from Unsplash)
└── README.md
```

## How to run it

No installation needed.

1. Download / clone this folder.
2. Double-click `index.html` (or right-click → Open with your browser).

That's it — the whole site runs from the file system.

## Deploying

- **GitHub Pages:** push this folder to a repo and enable Pages on the `main` branch.
- **Netlify / Vercel:** drag-and-drop the `FreshBite` folder onto the dashboard, or connect the repo. No build command is required — it's a static site.

## How data is stored

The site uses four `localStorage` keys:

| Key | Purpose |
|---|---|
| `freshbite_cart` | array of `{ id, qty }` for items in the cart |
| `freshbite_wishlist` | array of saved product ids |
| `freshbite_coupon` | the currently applied coupon object, if any |
| `freshbite_last_order` | the most recent placed order, shown on the confirmation page |

Since this is a front-end-only project, orders are **not** sent anywhere or emailed — the confirmation page simply reads back what was just saved to `localStorage`. Payment is simulated for learning purposes only; no real transactions occur.

## Notes for future improvement

- Swap `localStorage` for a real backend + database to persist orders across devices.
- Add real payment gateway integration (e.g. Stripe/Razorpay) if this became a production project.
- Add user accounts / login for order history.
