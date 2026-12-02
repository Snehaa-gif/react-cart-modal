import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartModal from "./components/CartModal";
import Alert from "./components/Alert";

const API_URL = "https://fakestoreapi.com/products";

/**
 * App is the top-level component. It owns all the state:
 *  - products: the list fetched from the Fake Store API
 *  - cart: the products the user has added
 *  - isCartOpen: whether the cart modal is showing
 *  - alertMessage: text for the pop-up alert (empty = hidden)
 * Child components get what they need through props.
 */
function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  // Fetch the products once, when the app first loads
  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError("Could not load products. Please check your connection and try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Hide the alert automatically after 2.5 seconds
  useEffect(() => {
    if (!alertMessage) return;
    const timer = setTimeout(() => setAlertMessage(""), 2500);
    return () => clearTimeout(timer);
  }, [alertMessage]);

  /** Add a product to the cart, or show an alert if it is already there. */
  function handleAddToCart(product) {
    const alreadyInCart = cart.some((item) => item.id === product.id);
    if (alreadyInCart) {
      setAlertMessage("Item already added to the cart");
      return;
    }
    setCart((prevCart) => [...prevCart, product]);
  }

  /** Remove a product from the cart by its id. */
  function handleRemoveFromCart(productId) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  }

  // Total value of everything in the cart
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar cartCount={cart.length} onCartClick={() => setIsCartOpen(true)} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold sm:text-4xl">Shop our products</h1>
          <p className="mt-2 text-slate-500">Add items to your cart and view them anytime from the cart button.</p>
        </header>

        <ProductList
          products={products}
          cart={cart}
          loading={loading}
          error={error}
          onAddToCart={handleAddToCart}
        />
      </main>

      {isCartOpen && (
        <CartModal
          cart={cart}
          total={cartTotal}
          onRemove={handleRemoveFromCart}
          onClose={() => setIsCartOpen(false)}
        />
      )}

      <Alert message={alertMessage} onClose={() => setAlertMessage("")} />
    </div>
  );
}

export default App;
