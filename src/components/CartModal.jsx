import { useEffect } from "react";

/**
 * CartModal lists every product in the cart, each with a Remove from Cart button,
 * plus the number of items and the total price.
 *
 * Props:
 *  - cart: array of products in the cart
 *  - total: total price of the cart
 *  - onRemove: called with a product id to remove it
 *  - onClose: called to close the modal
 */
function CartModal({ cart, total, onRemove, onClose }) {
  // Close the modal with the Escape key, and stop the page behind it from scrolling
  useEffect(() => {
    const handleKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-40 flex items-end justify-center bg-slate-900/60 p-0 sm:items-center sm:p-4"
      onClick={onClose} // clicking the dark background closes the modal
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="animate-slide-up flex max-h-[90vh] w-full flex-col rounded-t-2xl bg-white shadow-2xl sm:max-w-lg sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()} // clicks inside the box don't close it
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 id="cart-title" className="text-lg font-semibold">
            Your Cart <span className="text-slate-400">({cart.length} {cart.length === 1 ? "item" : "items"})</span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="py-12 text-center text-slate-500">
              <p className="text-4xl" aria-hidden="true">🛒</p>
              <p className="mt-3">Your cart is empty.</p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {cart.map((item) => (
                <li key={item.id} className="flex items-center gap-4 py-4">
                  <img src={item.image} alt={item.title} className="h-16 w-16 flex-shrink-0 rounded-lg object-contain" />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-sm font-medium">{item.title}</p>
                    <p className="mt-1 font-semibold text-indigo-600">${item.price.toFixed(2)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    className="flex-shrink-0 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50"
                  >
                    Remove from Cart
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer with total */}
        <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
          <span className="text-slate-500">Total</span>
          <span className="text-xl font-bold">${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

export default CartModal;
