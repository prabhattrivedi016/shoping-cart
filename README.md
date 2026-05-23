# ShopCart

A React shopping cart app built with Vite, TypeScript, and Tailwind CSS. Browse products from a public API, filter by category and price, view details, and manage a cart persisted in `localStorage`.

## Tech stack

- **React 19** + **TypeScript**
- **Vite** — dev server and build
- **React Router** — client-side routing
- **Tailwind CSS v4** — styling
- **Axios** — API requests
- **Lucide React** / **React Icons** — icons

## Getting started

### Prerequisites

- Node.js 18+
- npm

### Install and run

```bash
npm install
npm run dev
```

### Other scripts

| Command           | Description                     |
| ----------------- | ------------------------------- |
| `npm run build`   | Type-check and production build |
| `npm run preview` | Preview production build        |
| `npm run lint`    | Run ESLint                      |

## Project structure

```
cart/
├── public/                 # Static assets (favicon, icons)
├── src/
│   ├── assets/             # Images (hero, logos)
│   ├── context/
│   │   └── cartContext.tsx # Cart state + localStorage
│   ├── screens/
│   │   ├── Home/
│   │   │   └── index.tsx   # Landing page
│   │   ├── Navbar/
│   │   │   ├── index.tsx   # Router + routes
│   │   │   └── components/
│   │   │       └── Header.tsx  # Nav bar + cart drawer
│   │   ├── Products/
│   │   │   ├── index.tsx   # Product list + filters
│   │   │   └── types.ts    # Product TypeScript types
|   |   |   |__ components/
|   |   |        |__FilterModal.tsx # Filter by category wise + sorting ascending and descending order by price
│   │   └── ProductDetails/
│   │       └── index.tsx   # Single product view
│   ├── App.tsx             # Root layout (renders Navbar)
│   ├── main.tsx            # Entry point + CartProvider
│   └── index.css           # Global styles
├── index.html
├── package.json
└── vite.config.ts
```

## Pages and routing

Routing is defined in `src/screens/Navbar/index.tsx`:

| Route           | Page                | Description                                 |
| --------------- | ------------------- | ------------------------------------------- |
| `/`             | **Home**            | Hero, features, “Shop Now” link to products |
| `/products`     | **Products**        | Grid of products with filter modal          |
| `/products/:id` | **Product Details** | Single product by ID                        |

## For installing and setting up the project in any local device
  1. just clone the codebase through this command git clone "git@github.com:prabhattrivedi016/shoping-cart.git"
  2. run command "npm install" for installing all the packages
  3. run command "npm run dev"-- for running the project 
