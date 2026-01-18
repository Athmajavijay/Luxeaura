import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import { useNavigate, Link } from "react-router-dom";
import { ShoppingCart, Loader2 } from "lucide-react";

const ProductCard = ({ product }) => {
  const { user } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [adding, setAdding] = useState(false);

  const isOutOfStock = product.countInStock === 0;

  console.log('[ProductCard] Rendered with:', { 
    productId: product._id,
    hasUser: !!user, 
    hasAddToCart: !!addToCart,
    isOutOfStock
  });

  /**
   * Add to cart handler
   * - Requires authentication
   * - Redirects guest users to login
   */
  const handleAddToCart = async () => {

    // 🔐 Cart API is protected — user must be logged in
    if (!user) {
      console.log("[ProductCard] No user, redirecting to login");
      navigate("/login?redirect=/");
      return;
    }

    try {
      setAdding(true);
      setError(null);
      const result = await addToCart(product._id, 1);
    } catch (error) {
      console.error("[ProductCard] Error adding to cart:", error);
      setError(error.message || "Failed to add to cart");
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="group bg-slate-900 rounded-xl border border-slate-800 overflow-hidden hover:shadow-lg hover:shadow-indigo-900/10 transition-all duration-300">
      <Link to={`/product/${product._id}`} className="block relative">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-bold px-4 py-2 border-2 border-white rounded">
              OUT OF STOCK
            </span>
          </div>
        )}
      </Link>

      <div className="p-4">
        <h3 className="font-semibold text-slate-200 mb-2 truncate group-hover:text-indigo-400 transition-colors">
          {product.name}
        </h3>

        {error && (
          <div className="mb-3 p-2 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-slate-100">
            ${product.price.toFixed(2)}
          </span>

          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock || adding}
            className={`p-2 rounded-lg transition-all flex items-center justify-center ${
              isOutOfStock
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : adding
                ? 'bg-indigo-400 text-white cursor-wait'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-900/20'
            }`}
          >
            {adding ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <ShoppingCart size={20} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
