# OLIVE Hardware Store

> **Gaming hardware, carefully selected.**
>
> OLIVE is a responsive storefront for browsing PC components, discovering popular
> products, exploring hardware by brand, and managing a local shopping cart.

## Live Preview

[Open the live OLIVE Hardware Store](https://olive-store.netlify.app/)

<p align="center">
  <img src="docs/screenshots/home.png" alt="OLIVE storefront homepage with gaming PC hero" width="100%" />
</p>

<p align="center">
  <strong>Browse components. Compare the essentials. Build your next setup.</strong>
</p>

---

## Overview

OLIVE Hardware Store is a front-end demonstration storefront built with React.
It brings together product category pages, product details, brand discovery,
company information, and a cart experience in one responsive application.

The current catalog is served from static JSON files in `public/api/`, while
product images are stored locally under `public/images/`. This keeps the demo
easy to run without a separate API server or a database.

### What you can do

- Browse featured hardware from the home page.
- Explore processors, graphics cards, PC cases, and memory.
- Open product details and add products to the cart.
- Browse supported brands and view products matched to a selected brand.
- Review cart quantities, remove items, and see an order summary.
- Learn about OLIVE from the About Us page.

## Screenshots

These screenshots were captured from the running application at a desktop
viewport. They are stored in `docs/screenshots/` so they can be viewed directly
from the repository.

# Home

![OLIVE homepage with the gaming PC hero](docs/screenshots/home.png)

# Graphics Cards

![Graphics card category page with product listings](docs/screenshots/gpu.png)

# Top Brands

![Brand directory with selectable hardware brands](docs/screenshots/brands.png)

# About OLIVE

![About OLIVE page and company story](docs/screenshots/about.png)

# Shopping Cart

![Shopping cart with empty state and order summary](docs/screenshots/cart.png)

## Highlights

### Shopping experience

- **Product discovery:** home page highlights popular items, while dedicated
  category pages provide a clear starting point for component browsing.
- **Product details:** product cards link to a detail page with pricing,
  specifications, and an add-to-cart action.
- **Brand directory:** select a supported brand to see matching catalog items.
- **Cart persistence:** cart contents are stored in the browser's
  `localStorage`, so they remain available after a reload in the same browser.
- **Quantity controls:** increase or decrease quantities and remove individual
  cart lines.
- **Order summary:** subtotal, shipping, tax, and total are calculated from the
  current cart.
- **Responsive layouts:** navigation, heroes, product grids, and the cart adapt
  to narrower screens.

### Visual and implementation improvements

- Replaced externally hosted product photos with local image assets to make
  catalog rendering more predictable.
- Added shared category hero components to keep the CPU, GPU, case, and RAM
  pages visually consistent.
- Added brand and About Us pages with dedicated visual assets.
- Centralized navigation labels and catalog URL definitions for reuse.
- Added loading, empty, and error states to the product listing experience.
- Added accessible labels and status announcements to key cart controls.

## Pages and routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero section and popular product cards. |
| `/cpu` | Processors | CPU category landing and catalog. |
| `/gpu` | Graphics Cards | GPU category landing and catalog. |
| `/case` | PC Cases | PC case category landing and catalog. |
| `/ram` | Memory | RAM category landing and catalog. |
| `/product/:category/:id` | Product details | Product information and add-to-cart action. |
| `/brands` | Top Brands | Browse the supported brand directory. |
| `/brands/:slug` | Brand products | View catalog items matched to a brand. |
| `/about-us` | About OLIVE | Company story, values, and mission. |
| `/cart` | Shopping cart | Manage cart lines and review the demo order summary. |
| `/Login` | Login / Sign up | Authentication interface preview. |

## Technology

| Area | Tools |
|---|---|
| UI | React 19 |
| Development server and bundler | Vite |
| Routing | React Router |
| Styling | Tailwind CSS, component-scoped CSS, and PostCSS |
| Icons | Lucide React |
| Pagination | Material UI (MUI) |
| Product data | Static JSON files |
| Cart persistence | Browser `localStorage` |

## Getting started

### Requirements

- Node.js and npm compatible with the installed Vite version.
- Git, if you are cloning the repository.

### Install and run locally

```bash
git clone <repository-url>
cd olive_hardware_store
npm install
npm run dev
```

Vite prints a local development URL in the terminal (normally
`http://localhost:5173`). Open that URL in a browser to use the store.

### Production build

```bash
npm run build
npm run preview
```

The optimized static site is generated in `dist/`. The preview server lets you
check the production build locally before deployment.

## Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server with hot module replacement. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Serve the built site locally for a production-style check. |
| `npm run lint` | Run ESLint across the project. |

## Catalog data and images

### Static catalog files

The application reads these JSON files from `public/api/`:

| File | Contents |
|---|---|
| `popular.json` | Products featured on the home page. |
| `cpus.json` | Processor catalog. |
| `gpus.json` | Graphics card catalog. |
| `cases.json` | PC case catalog. |
| `ram.json` | Memory catalog. |

The category pages load their catalog data from these files. Popular products
can reference an image from any component family.

### Product image paths

Catalog records use root-relative image paths, for example:

```json
{
  "id": 1,
  "name": "Example graphics card",
  "image": "/images/gpu/example-graphics-card.webp",
  "price": 499.99,
  "old_price": 549.99
}
```

Product images are organized by category:

```text
public/images/
├── case/
├── cooler/
├── cpu/
├── gpu/
├── motherboard/
├── psu/
├── ram/
└── storage/
```

Keep the JSON path and the image filename in sync. When adding a product image,
verify that the file exists under `public/images/` and that the browser can
request it from the corresponding root-relative URL.

### Cart calculations

The current cart summary is a front-end demo with values defined in
`src/pages/Cart.jsx`:

- Shipping is **$24.99** for a non-empty order up to and including **$1,000**.
- Shipping is free when the subtotal is greater than **$1,000**.
- Tax is calculated at **10% of the subtotal**.
- The displayed total is subtotal + shipping + tax.

These values are examples for the demo and should be replaced with
server-calculated totals in a production checkout flow.

## Project structure

```text
.
├── public/
│   ├── api/                    # Static product catalogs
│   ├── images/                 # Local product photography
│   ├── olive-about/            # About page public assets
│   └── olive-brands/           # Brand page public assets
├── docs/
│   └── screenshots/            # README screenshots
├── src/
│   ├── App.jsx                 # Routes and shared application shell
│   ├── catalog.js              # Catalog URLs and brand product helpers
│   ├── navigationLabels.js     # Shared navigation labels
│   ├── components/
│   │   ├── BrandsSection/      # Brand directory
│   │   ├── Footer/             # Site footer
│   │   ├── Navbar/             # Site navigation
│   │   ├── ProductCard/        # Product card and detail navigation
│   │   ├── ProductDetails/     # Product detail view
│   │   └── ProductList/        # Catalog loading, states, and pagination
│   └── pages/
│       ├── AboutUs/            # About page
│       ├── Case/               # PC case category
│       ├── Cpu/                # Processor category
│       ├── Gpu/                # Graphics card category
│       ├── Ram/                # Memory category
│       ├── cart-design/        # Cart presentation components and styles
│       └── Shop.jsx            # Home page composition
├── index.html
├── package.json
└── vite.config.js
```

## How to extend the store

### Add or update a product

1. Add the product record to the appropriate JSON file in `public/api/`.
2. Put its image in the matching `public/images/<category>/` directory.
3. Use a root-relative image URL such as `/images/cpu/new-processor.webp`.
4. If the item should appear on the home page, add a corresponding record to
   `public/api/popular.json`.
5. Run `npm run build` and confirm that the image URL returns successfully.

### Add a supported brand

1. Add a brand entry to `src/components/BrandsSection/brands.json`, including a
   unique slug and its card placement metadata.
2. Add the matching card image at
   `public/olive-brands/assets/cards/<slug>.png`.
3. Add a matching expression to `brandPatterns` in `src/catalog.js`. Brand
   results are matched against product names from the current catalogs.
4. Verify the `/brands` directory and the new `/brands/<slug>` page.

### Add a category page

Use the shared `CategoryHero` component and `ProductList` component where
possible. Register the page route in `src/App.jsx`, provide a category JSON
catalog, and store category artwork in that page's `assets/` directory.

## Current scope and planned improvements

This repository is a **front-end storefront demo**. The following items are
not production services yet:

- **Checkout:** the cart presents a demo checkout confirmation; it does not
  charge a payment method or create an order.
- **Authentication:** the login and sign-up page is an interface preview and
  does not authenticate users or persist accounts.
- **Inventory and pricing:** products and prices come from static JSON; there
  is no live inventory service.
- **Brand matching:** brand products are inferred from product names. A
  structured brand field in product records would be more reliable.
- **Order calculations:** tax and shipping are client-side demo values and
  must not be trusted for real orders.

### Suggested next improvements

- Connect the catalog and inventory to a validated backend API.
- Add search, sorting, and category filters.
- Store explicit brand and specification fields in every product record.
- Implement real authentication and secure account management.
- Integrate a payment provider and calculate order totals on the server.
- Add automated tests for routing, catalog loading, and cart calculations.
- Add image fallbacks and retry controls for failed product-image requests.
- Add deployment instructions and a continuous-integration workflow.

## Troubleshooting

### The development server starts, but a page is blank

- Check the browser console and terminal for runtime or import errors.
- Confirm that the route is spelled as listed in [Pages and routes](#pages-and-routes).
- Try a fresh dependency install only if npm reports missing packages.

### Product images are missing

- Confirm the image exists under `public/images/`.
- Check that the JSON `image` value starts with `/images/` and matches the
  exact filename and extension.
- Avoid external image URLs if the image should be bundled with the project.

### A brand page has no matching products

- Confirm the product name matches the expression configured for that brand in
  `src/catalog.js`.
- Check the brand slug in `brands.json` and confirm it is also present in
  `brandPatterns`.

### The cart looks different after a reload

Cart data is stored in this browser's `localStorage`. Clearing site data or
opening the application in another browser profile will result in a separate
cart.

## Contributing

1. Create a focused branch for your change.
2. Keep changes grouped by feature and follow the existing component patterns.
3. Run `npm run lint` and `npm run build`.
4. For visual updates, include before-and-after screenshots when useful.
5. Describe behavior changes and any demo-only limitations in your pull request.

---

**OLIVE Hardware Store** — a component storefront built for gamers and PC
enthusiasts.

## Contributors

Thanks to everyone who helped build OLIVE Hardware Store.

<p align="center">
  <a href="https://github.com/zmayyalleh-alt">
    <img src="https://avatars.githubusercontent.com/u/232754871?v=4" width="100" alt="Zaid's GitHub profile picture" />
  </a>
  &nbsp;&nbsp;
  <a href="https://github.com/mahadham96-blip">
    <img src="https://avatars.githubusercontent.com/u/232162271?v=4" width="100" alt="Mahmoud's GitHub profile picture" />
  </a>
  &nbsp;&nbsp;
  <a href="https://github.com/waleed-dev-0">
    <img src="https://avatars.githubusercontent.com/u/61951976?v=4" width="100" alt="Waleed's GitHub profile picture" />
  </a>
  &nbsp;&nbsp;
  <a href="https://github.com/saifabuzaroor">
    <img src="https://avatars.githubusercontent.com/u/231072668?v=4" width="100" alt="Saif's GitHub profile picture" />
  </a>
</p>

<p align="center">
  <a href="https://github.com/zmayyalleh-alt">Zaid</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/mahadham96-blip">Mahmoud</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/waleed-dev-0">Waleed</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/saifabuzaroor">Saif</a>
</p>

### Helper & Remaker

<p align="center">
  <a href="https://github.com/ahmadessawii06">
    <img src="https://avatars.githubusercontent.com/u/233433829?v=4" width="100" alt="Ahmad's GitHub profile picture" />
  </a>
  <br />
  <a href="https://github.com/ahmadessawii06"><strong>Ahmad Essawii</strong></a>
  <br />
  Helper &amp; Remaker
</p>

## Give this project a star

If you like OLIVE Hardware Store, please consider giving the repository a
⭐ on GitHub. Your support is appreciated!

<p align="center">
  <a href="https://github.com/waleed-dev-0/olive_hardware_store">
    <strong>⭐ Give this project a star</strong>
  </a>
</p>
