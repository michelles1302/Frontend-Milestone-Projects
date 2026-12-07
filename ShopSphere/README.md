# ShopSphere — E-Commerce Storefront

A responsive React storefront built with the Fake Store API. Users can browse products, search and filter the catalogue, view product details, save favourites, and manage a persistent shopping cart.

## Features

- Product catalogue fetched from `https://fakestoreapi.com/products`
- Category list fetched from the API
- Search by product title, category filtering, and price/rating sorting
- Product details route (`/product/:id`)
- Cart: add, remove, update quantities, item count, subtotal and shipping estimate
- Cart persistence with `localStorage`
- Wishlist saved in `localStorage`
- Demo checkout form (no real payment processing)
- Light/dark theme preference saved locally
- Loading, error, empty-cart, empty-results and 404 states
- Responsive layout for mobile, tablet and desktop

## Tech stack

React, Vite, React Router, Context API, React Hooks, Fetch API, CSS, Lucide React and Fake Store API.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

Create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/   Reusable UI components
  context/      Global cart and wishlist state
  hooks/        API data hooks
  pages/        Route-level page components
  utils/        Shared formatting helpers
  App.jsx
  main.jsx
  index.css
```

## API

- `GET https://fakestoreapi.com/products`
- `GET https://fakestoreapi.com/products/categories`
- `GET https://fakestoreapi.com/products/:id`

The Fake Store API is a demo API. Cart, wishlist and theme data are stored in browser `localStorage`; they are not sent to the API.

## Deployment

Deploy the repository to Vercel or Netlify. Use the following settings:

- Build command: `npm run build`
- Output directory: `dist`

For client-side routing, configure your host to rewrite unknown paths to `/index.html` (Vercel generally handles Vite SPA routing; for Netlify add a `_redirects` file containing `/* /index.html 200` in the public folder).

## Git commit plan

Make your own meaningful commits as you complete each stage. Suggested sequence:

1. `chore: scaffold React app with Vite`
2. `chore: install router and icon dependencies`
3. `feat: add shared app layout and navigation`
4. `feat: fetch products and categories from API`
5. `feat: build responsive product cards and grid`
6. `feat: add product search and category filter`
7. `feat: add product sorting controls`
8. `feat: implement product details route`
9. `feat: add global cart context`
10. `feat: implement cart quantity and removal controls`
11. `feat: persist cart with localStorage`
12. `feat: add wishlist and theme preferences`
13. `feat: add demo checkout and not found page`
14. `style: polish responsive storefront design`
15. `docs: add setup and deployment instructions`

Do not create fake commit history: commit the actual work as you progress.

## AI usage note

AI assistance was used to scaffold the project, suggest component organization, and help draft implementation code and documentation. Review, run, test and understand every component before submission. Update this note to accurately describe the assistance you used and the changes you made.

## Before submission

- [ ] Test product loading, search, category filter and sorting
- [ ] Test details routes and invalid product IDs
- [ ] Test add/remove/increase/decrease cart actions and totals
- [ ] Refresh the page and confirm cart and wishlist persist
- [ ] Test at mobile, tablet and desktop widths
- [ ] Add your own desktop and mobile screenshots to the README
- [ ] Push to a public GitHub repository
- [ ] Deploy and add the live URL above
