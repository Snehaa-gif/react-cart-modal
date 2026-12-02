/**
 * Navbar shows the shop name and a Cart button with the number of items.
 *
 * Props:
 *  - cartCount: number of products in the cart
 *  - onCartClick: called when the Cart button is clicked (opens the modal)
 */
function Navbar({ cartCount, onCartClick }) {
  return (
    <nav className="sticky top-0 z-30 bg-white/90 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2 text-xl font-bold text-indigo-600 sm:text-2xl">
          <span aria-hidden="true">🛍️</span> ShopEasy
        </a>

        <button
          type="button"
          onClick={onCartClick}
          className="relative flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2 font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
          aria-label={`Open cart, ${cartCount} items`}
        >
          <CartIcon />
          <span>Cart</span>
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-sm font-semibold text-indigo-600">
            {cartCount}
          </span>
        </button>
      </div>
    </nav>
  );
}

/** Simple shopping-cart icon (inline SVG). */
function CartIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.3 2.3c-.6.6-.2 1.7.7 1.7H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}

export default Navbar;
