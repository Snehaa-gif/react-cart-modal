# ShopEasy – Add to Cart with Modal

A React app that fetches products from the [Fake Store API](https://fakestoreapi.com/) and lets you add them to a cart, which opens in a modal.

## Features
- Fetches the product list from `https://fakestoreapi.com/products` when the app loads (with loading and error states).
- Each product card shows the image, title, category, price and an **Add to Cart** button.
- Adding a product that is already in the cart shows the alert **"Item already added to the cart"**.
- The **Navbar** shows the live number of items in the cart.
- Clicking **Cart** opens a modal listing every product in the cart, the item count and the total price.
- Each item in the modal has a **Remove from Cart** button.
- The modal closes with the ✕ button, the Escape key, or by clicking outside it.
- Responsive grid: 1 column on phones, up to 4 on large screens.

## Tech stack
- React (Vite)
- Tailwind CSS
- JavaScript (`useState`, `useEffect`, props)

## Project structure
```
src/
  App.jsx                  holds all state (products, cart, modal, alert) and passes it down as props
  components/
    Navbar.jsx             shop name + Cart button with item count
    ProductList.jsx        responsive grid, loading and error states
    ProductCard.jsx        a single product with the Add to Cart button
    CartModal.jsx          the cart modal with Remove from Cart buttons and total
    Alert.jsx              the "Item already added to the cart" alert
```

## Run locally
```
git clone https://github.com/Snehaa-gif/react-cart-modal.git
cd react-cart-modal
npm install
npm run dev
```
Then open the local address shown in the terminal (usually http://localhost:5173).

## Build
```
npm run build
```
The production files are created in the `dist` folder.
