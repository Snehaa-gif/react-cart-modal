import ProductCard from "./ProductCard";

/**
 * ProductList shows every product in a responsive grid.
 * It also handles the loading and error states.
 *
 * Props:
 *  - products: array of products from the API
 *  - cart: array of products already in the cart (to mark them as added)
 *  - loading: true while products are being fetched
 *  - error: error message, if the fetch failed
 *  - onAddToCart: passed down to each ProductCard
 */
function ProductList({ products, cart, loading, error, onAddToCart }) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-24 text-slate-500">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return <p className="rounded-lg bg-red-50 p-6 text-center text-red-600">{error}</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          inCart={cart.some((item) => item.id === product.id)}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;
