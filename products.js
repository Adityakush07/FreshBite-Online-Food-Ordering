/* ==========================================================================
   products.js
   This file holds all the "data" for FreshBite: the food items, the
   customer reviews, and the coupon codes. Since we don't have a real
   database, this array acts like one. Every other page reads from here.
   ========================================================================== */

const PRODUCTS = [
  {
    id: "p01",
    name: "Smoky BBQ Beef Burger",
    category: "Burgers",
    price: 249,
    rating: 4.7,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=400&fit=crop",
    description: "Double beef patty, smoked BBQ glaze, cheddar, crispy onions."
  },
  {
    id: "p02",
    name: "Classic Chicken Zinger",
    category: "Burgers",
    price: 219,
    rating: 4.5,
    badge: "",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&h=400&fit=crop",
    description: "Crispy fried chicken fillet, spicy mayo, iceberg lettuce."
  },
  {
    id: "p03",
    name: "Margherita Wood-Fired Pizza",
    category: "Pizza",
    price: 329,
    rating: 4.8,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1664309641932-0e03e0771b97?w=500&h=400&fit=crop",
    description: "San marzano tomato, fresh mozzarella, basil, olive oil."
  },
  {
    id: "p04",
    name: "Peri-Peri Chicken Pizza",
    category: "Pizza",
    price: 379,
    rating: 4.6,
    badge: "Spicy",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&h=400&fit=crop",
    description: "Peri-peri marinated chicken, bell peppers, mozzarella."
  },
  {
    id: "p05",
    name: "Farm Garden Salad",
    category: "Salads",
    price: 189,
    rating: 4.3,
    badge: "Healthy",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=400&fit=crop",
    description: "Mixed greens, cherry tomatoes, cucumber, feta, herb vinaigrette."
  },
  {
    id: "p06",
    name: "Creamy Chicken Caesar",
    category: "Salads",
    price: 229,
    rating: 4.5,
    badge: "",
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&h=400&fit=crop",
    description: "Grilled chicken, romaine, parmesan, garlic croutons."
  },
  {
    id: "p07",
    name: "Creamy Alfredo Pasta",
    category: "Pasta",
    price: 289,
    rating: 4.6,
    badge: "New",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&h=400&fit=crop",
    description: "Fettuccine tossed in a rich parmesan cream sauce."
  },
  {
    id: "p08",
    name: "Spicy Arrabbiata Penne",
    category: "Pasta",
    price: 269,
    rating: 4.4,
    badge: "Spicy",
    image: "https://images.unsplash.com/photo-1608219992759-8d74ed8d76eb?w=500&h=400&fit=crop",
    description: "Penne in a fiery tomato-chili sauce with fresh basil."
  },
  {
    id: "p09",
    name: "Golden Crispy Fries",
    category: "Sides",
    price: 99,
    rating: 4.5,
    badge: "",
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=500&h=400&fit=crop",
    description: "Hand-cut potatoes, double-fried, sea salt."
  },
  {
    id: "p10",
    name: "Cheesy Garlic Bread",
    category: "Sides",
    price: 129,
    rating: 4.6,
    badge: "",
    image: "https://images.unsplash.com/photo-1556008531-57e6eefc7be4?w=500&h=400&fit=crop",
    description: "Toasted baguette, garlic butter, melted mozzarella."
  },
  {
    id: "p11",
    name: "Molten Chocolate Lava Cake",
    category: "Desserts",
    price: 159,
    rating: 4.9,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=400&fit=crop",
    description: "Warm chocolate cake with a gooey molten center."
  },
  {
    id: "p12",
    name: "Triple Scoop Ice Cream",
    category: "Desserts",
    price: 139,
    rating: 4.5,
    badge: "",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500&h=400&fit=crop",
    description: "Vanilla, chocolate & strawberry scoops with wafer."
  },
  {
    id: "p13",
    name: "Fresh Watermelon Cooler",
    category: "Beverages",
    price: 89,
    rating: 4.4,
    badge: "New",
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500&h=400&fit=crop",
    description: "Chilled watermelon juice with a hint of mint."
  },
  {
    id: "p14",
    name: "Iced Caramel Coffee",
    category: "Beverages",
    price: 109,
    rating: 4.6,
    badge: "",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&h=400&fit=crop",
    description: "Cold brew coffee, caramel drizzle, milk foam."
  },
  {
    id: "p15",
    name: "Loaded Beef Tacos",
    category: "Sides",
    price: 219,
    rating: 4.5,
    badge: "Spicy",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&h=400&fit=crop",
    description: "Three soft-shell tacos, seasoned beef, salsa, lime."
  },
  {
    id: "p16",
    name: "Grilled Veggie Sandwich",
    category: "Burgers",
    price: 179,
    rating: 4.2,
    badge: "Healthy",
    image: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=500&h=400&fit=crop",
    description: "Grilled zucchini, bell peppers, hummus, multigrain bread."
  }
];

/* Customer reviews shown on the homepage */
const REVIEWS = [
  {
    name: "Ananya Sharma",
    rating: 5,
    text: "The BBQ burger is unreal and it actually arrived hot. FreshBite is my go-to now."
  },
  {
    name: "Rohit Verma",
    rating: 5,
    text: "Ordered the lava cake on a whim, ended up ordering it three more times this month."
  },
  {
    name: "Meera Nair",
    rating: 4,
    text: "Great variety of healthy options too, the Caesar salad is generous and fresh."
  },
  {
    name: "Karan Malhotra",
    rating: 5,
    text: "Super simple checkout, and the order tracking on the confirmation page is a nice touch."
  }
];

/* Coupon codes usable in the cart / checkout */
const COUPONS = {
  "FRESH10": { type: "percent", value: 10, label: "10% off your order" },
  "WELCOME50": { type: "flat", value: 50, label: "\u20b950 off for new customers" },
  "FREESHIP": { type: "shipping", value: 0, label: "Free delivery" }
};

/* Flat delivery fee, used unless FREESHIP coupon is applied */
const DELIVERY_FEE = 40;
