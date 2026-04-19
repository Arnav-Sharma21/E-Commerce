# 🛍️ Maison — A Curated E-Commerce Storefront

A clean, editorial-style React e-commerce app built with **Vite**, **Tailwind CSS**, **Framer Motion**, and the **FakeStore API**. Inspired by luxury retail aesthetics — italic serif typography, warm cream surfaces, and fluid page transitions — Maison delivers a premium shopping experience.

---

## ✨ Features

- **Product Browsing** — Browse all products or filter by category (Electronics, Men's, Women's, Jewelry)
- **Live Search** — Debounced search filtering across product titles, categories, and descriptions
- **Advanced Filters** — Sort by price, rating, or name; filter by price range; category sidebar
- **Product Detail Page** — Full product info with quantity selector, star ratings, and related products
- **Shopping Cart** — Add/remove items, adjust quantities, running total with tax calculation
- **Wishlist** — Save products for later, persisted via Context API
- **Checkout Flow** — Multi-field form with full validation (React Hook Form + Yup schema)
- **Order Success** — Animated confirmation screen with auto-redirect
- **Loading Skeletons** — Shimmer placeholders for every data-loading state
- **Page Transitions** — Smooth animated route changes via Framer Motion `AnimatePresence`
- **Toast Notifications** — Cart/wishlist feedback via `react-toastify`
- **Responsive Navbar** — Scroll-aware glass effect, animated cart/wishlist badge counters, mobile hamburger menu

---

## 🗂️ Project Structure

```bash
src/
├── App.jsx                    # Route definitions + AnimatePresence wrapper
├── main.jsx                   # Entry point: providers, BrowserRouter, ToastContainer
├── index.css                  # Global styles and Tailwind directives
│
├── pages/
│   ├── Home.jsx               # Hero, category grid, featured products, promo banner
│   ├── Products.jsx           # Full catalog with filters, search, sort, mobile drawer
│   ├── ProductDetails.jsx     # Single product view, quantity selector, related products
│   ├── Cart.jsx               # Cart item list, totals, checkout CTA
│   ├── Wishlist.jsx           # Saved items grid with move-to-cart option
│   └── Checkout.jsx           # Shipping + payment form, order summary, success screen
│
├── components/
│   ├── Navbar.jsx             # Sticky nav with scroll blur, badges, mobile menu
│   ├── Footer.jsx             # Site footer with links
│   ├── ProductCard.jsx        # Reusable card: image, title, price, wishlist/cart actions
│   ├── CartItem.jsx           # Cart row: image, quantity controls, remove button
│   ├── Filters.jsx            # Category, price range, and sort controls sidebar
│   ├── SearchBar.jsx          # Controlled search input component
│   ├── LoadingSkeleton.jsx    # Shimmer skeleton for product grid loading states
│   └── StarRating.jsx         # Visual star rating display component
│
├── context/
│   ├── CartContext.jsx        # Cart state: add, remove, update quantity, total
│   └── WishlistContext.jsx    # Wishlist state: toggle, check membership
│
├── hooks/
│   ├── useProducts.js         # Fetches products/categories from FakeStore API
│   └── useDebounce.js         # Debounce hook for search input (350ms delay)
│
├── services/
│   └── api.js                 # Axios instance + API call functions (FakeStore API)
│
└── utils/
    ├── helpers.js             # formatPrice, formatCategory, sortProducts, filterByPrice
    └── animations.js          # Reusable Framer Motion variants
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Arnav-Sharma21/E-Commerce
cd E-Commerce
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

> No API key is required — this project uses the free FakeStore API.

---

## 🛠️ Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI library |
| Vite | Build tool and dev server |
| React Router v6 | Client-side routing |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Page transitions and animations |
| Axios | API requests |
| React Hook Form | Form state management |
| Yup | Checkout validation |
| React Icons | Icons |
| React Toastify | Toast notifications |
| Swiper | Product slider |
| FakeStore API | Product data source |

---

## 🎨 Design System

The app uses an editorial, luxury-inspired visual style:

- Warm cream backgrounds
- Deep ink text hierarchy
- Amber accent highlights
- Serif display typography for headings
- Clean sans-serif typography for UI and body content

---

## 📄 Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🔗 Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero section, category grid, featured picks |
| `/products` | Products | Full catalog with filters and search |
| `/products/:id` | ProductDetails | Single product with related items |
| `/cart` | Cart | Shopping bag with totals |
| `/wishlist` | Wishlist | Saved items |
| `/checkout` | Checkout | Order form and confirmation |

---

## ⚠️ Known Limitations

- FakeStore API is a public mock API, so product data is fixed.
- Payment flow is demo-only and does not process real transactions.
- Cart and wishlist persistence depend on `localStorage`.

---

## 📬 Contributing

Pull requests are welcome. For major changes, open an issue first to discuss them.

---
