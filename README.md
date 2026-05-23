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

Open the URL shown in the terminal (usually `http://localhost:5173`).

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

The **Header** (`src/screens/Navbar/components/Header.tsx`) is shown on every page. It includes:

- Logo linking to home
- Nav links: Home, Products
- Shopping cart icon with item count
- Slide-out cart drawer (remove items, total, clear cart)

## Cart

Cart logic lives in `src/context/cartContext.tsx`:

- `addToCart` — adds product or increments quantity
- `removeFromCart` — removes a line item
- `increaseQuantity` / `decreaseQuantity`
- `clearCart`
- `totalPrice` — sum of `price × quantity`
- Cart is saved to **`localStorage`** under the key `cartItems`

`CartProvider` wraps the app in `src/main.tsx`.

## API

Products are loaded from [Platzi Fake Store API](https://api.escuelajs.co/api/v1/products):

- **List:** `GET https://api.escuelajs.co/api/v1/products`
- **Detail:** `GET https://api.escuelajs.co/api/v1/products/:id`

Each product includes `title`, `description`, `price`, `images`, and `category`.

## Filtering products

On the **Products** page (`/products`), use the **Filter** button (top right) to open a modal.

### Filter options

| Filter        | Behavior                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------- |
| **Category**  | Dropdown of unique category names from the loaded products. “All categories” shows every product. |
| **Min price** | Only products with `price >= min`                                                                 |
| **Max price** | Only products with `price <= max`                                                                 |

### Actions

- **Apply** — runs filters on the client and updates the grid; closes the modal
- **Clear** — resets category and price inputs and shows all products again

Filters combine with **AND** logic (category and min and max must all match when set). Filtering is done in memory on the fetched list (no extra API call).

If no products match, an empty state is shown with a link to clear filters.

### Implementation notes

- `productsList` — full list from the API
- `filteredList` — list shown in the grid after applying filters
- Categories for the dropdown are derived with `useMemo` from product `category.name` values

## Features by page

### Home (`/`)

- Hero with CTA to `/products`
- Stats and feature cards (delivery, payment, quality)

### Products (`/products`)

- Loading state while fetching
- Responsive product cards (image, category, title, description, price)
- **Add To Cart** and **View Details**
- Product filtering (see above)

### Product details (`/products/:id`)

- Fetches single product by route `id`
- Loading, error, and not-found states
- **Add To Cart**, **Buy Now** (UI only)
- Back link to `/products`

## License

Private project — use as needed for learning or demos.
