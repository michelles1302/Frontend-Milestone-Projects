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

## Screenshots

<img width="1887" height="955" alt="Screenshot 2026-12-11 205439" src="https://github.com/user-attachments/assets/239282c0-5acc-44cf-9fc9-16fa8b93179a" />
<img width="1885" height="950" alt="Screenshot 2026-12-11 205458" src="https://github.com/user-attachments/assets/8871a65a-4f09-4a53-bf55-58d3318bad51" />
<img width="1888" height="953" alt="Screenshot 2026-12-11 205522" src="https://github.com/user-attachments/assets/81611180-e3ec-42dc-a1c9-c874abd78069" />
<img width="1911" height="962" alt="Screenshot 2026-12-11 205603" src="https://github.com/user-attachments/assets/cb05ad58-aa74-4436-8987-2fdeb4c7e016" />
<img width="1878" height="935" alt="Screenshot 2026-12-11 205625" src="https://github.com/user-attachments/assets/d18150e4-66e8-465f-b47c-806163e2ed35" />
<img width="1917" height="952" alt="Screenshot 2026-12-11 205638" src="https://github.com/user-attachments/assets/af7f3974-5278-4418-936b-b02251b63841" />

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
