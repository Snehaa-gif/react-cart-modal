/**
 * ProductCard shows one product: image, title, category, price and an Add to Cart button.
 *
 * Props:
 *  - product: { id, title, price, image, category }
 *  - inCart: true if this product is already in the cart
 *  - onAddToCart: called with the product when the button is clicked
 */
function ProductCard({ product, inCart, onAddToCart }) {
  const { title, price, image, category } = product;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-56 items-center justify-center bg-white p-6">
        <img src={image} alt={title} className="h-full w-full object-contain" loading="lazy" />
      </div>

      <div className="flex flex-1 flex-col gap-3 border-t border-slate-100 p-5">
        <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium capitalize text-indigo-600">
          {category}
        </span>

        <h2 className="line-clamp-2 font-semibold leading-snug" title={title}>
          {title}
        </h2>

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <p className="text-xl font-bold text-slate-900">${price.toFixed(2)}</p>

          {/* The button is never disabled: clicking it again shows the "already added" alert */}
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-4 ${
              inCart
                ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200 focus:ring-emerald-100"
                : "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-200"
            }`}
          >
            {inCart ? "✓ Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
