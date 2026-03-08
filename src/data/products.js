/**
 * products.js — Local demo product data
 * Contains 15 products across 3 categories: Electronics, Clothing, Accessories.
 * Each product has an id, title, price, rating, category, image, and description.
 */

const products = [
  // ───────────────── Electronics ─────────────────
  {
    id: 1,
    title: "Wireless Bluetooth Headphones",
    price: 59.99,
    rating: 4.5,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    description:
      "Premium over-ear wireless headphones with active noise cancellation, 30-hour battery life, and Hi-Res Audio support. Perfect for music lovers and remote workers.",
  },
  {
    id: 2,
    title: "Smart Watch Pro",
    price: 199.99,
    rating: 4.7,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",
    description:
      "Feature-packed smartwatch with heart-rate monitoring, GPS tracking, sleep analysis, and a stunning AMOLED display. Water-resistant up to 50 meters.",
  },
  {
    id: 3,
    title: "Portable Bluetooth Speaker",
    price: 39.99,
    rating: 4.3,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80",
    description:
      "Compact waterproof Bluetooth speaker with 360° surround sound, 12-hour playtime, and built-in microphone for hands-free calls.",
  },
  {
    id: 4,
    title: "USB-C Fast Charger",
    price: 24.99,
    rating: 4.1,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80",
    description:
      "65W GaN USB-C fast charger compatible with laptops, tablets, and smartphones. Ultra-compact design for travel.",
  },
  {
    id: 5,
    title: "Mechanical Gaming Keyboard",
    price: 89.99,
    rating: 4.6,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80",
    description:
      "RGB mechanical keyboard with hot-swappable switches, programmable macros, and an aircraft-grade aluminium frame.",
  },

  // ───────────────── Clothing ─────────────────
  {
    id: 6,
    title: "Classic Denim Jacket",
    price: 74.99,
    rating: 4.4,
    category: "Clothing",
    image:
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&q=80",
    description:
      "Timeless medium-wash denim jacket crafted from 100% cotton. Features button-front closure, chest pockets, and adjustable waist tabs.",
  },
  {
    id: 7,
    title: "Running Sneakers",
    price: 109.99,
    rating: 4.8,
    category: "Clothing",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    description:
      "Lightweight performance running shoes with responsive cushioning, breathable mesh upper, and durable rubber outsole.",
  },
  {
    id: 8,
    title: "Cotton Crew-Neck T-Shirt",
    price: 19.99,
    rating: 4.2,
    category: "Clothing",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80",
    description:
      "Soft, pre-shrunk 100% organic cotton t-shirt. Available in multiple colors. Relaxed fit for all-day comfort.",
  },
  {
    id: 9,
    title: "Slim-Fit Chinos",
    price: 49.99,
    rating: 4.3,
    category: "Clothing",
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&q=80",
    description:
      "Versatile slim-fit chinos made from stretch-blend fabric. Smart enough for the office, casual enough for weekends.",
  },
  {
    id: 10,
    title: "Wool Blend Overcoat",
    price: 149.99,
    rating: 4.6,
    category: "Clothing",
    image:
      "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=400&q=80",
    description:
      "Elegant single-breasted overcoat in a warm wool-polyester blend. Notch lapels, side pockets, and a tailored silhouette.",
  },

  // ───────────────── Accessories ─────────────────
  {
    id: 11,
    title: "Leather Crossbody Bag",
    price: 64.99,
    rating: 4.5,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80",
    description:
      "Handcrafted genuine leather crossbody bag with adjustable strap, zip closure, and multiple interior compartments.",
  },
  {
    id: 12,
    title: "Aviator Sunglasses",
    price: 29.99,
    rating: 4.4,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80",
    description:
      "Classic aviator sunglasses with polarised UV400 lenses and a lightweight metal frame. Includes a protective hard case.",
  },
  {
    id: 13,
    title: "Minimalist Wrist Watch",
    price: 129.99,
    rating: 4.7,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&q=80",
    description:
      "Sleek analogue watch with a sapphire-crystal glass face, genuine leather strap, and Japanese quartz movement.",
  },
  {
    id: 14,
    title: "Canvas Backpack",
    price: 44.99,
    rating: 4.3,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80",
    description:
      "Durable canvas backpack with a padded laptop sleeve, water-resistant coating, and ergonomic shoulder straps.",
  },
  {
    id: 15,
    title: "Silver Chain Necklace",
    price: 34.99,
    rating: 4.1,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80",
    description:
      "Elegant sterling-silver chain necklace, 18-inch length with a lobster-claw clasp. Hypoallergenic and tarnish-resistant.",
  },
];

export default products;
