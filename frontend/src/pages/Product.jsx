import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductById } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import {
  Star,
  ChevronLeft,
  ShoppingCart,
  CheckCircle,
  XCircle,
  Loader2,
  Sparkles,
  ChevronDown as ChevronDownIcon
} from 'lucide-react';

const formatCategory = (cat) =>
  cat ? cat.charAt(0).toUpperCase() + cat.slice(1) : '';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const contextValue = useContext(CartContext) || {};
  const { addToCart = () => console.warn('addToCart not implemented') } = contextValue;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [adding, setAdding] = useState(false);
  const [cartError, setCartError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const getProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const { data } = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError('Failed to load product.');
      } finally {
        setLoading(false);
      }
    };
    getProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-950">
        <div className="animate-spin h-12 w-12 border-4 border-slate-800 border-t-indigo-600 rounded-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-center p-4">
        <p className="text-red-400 font-semibold mb-4 text-xl">{error}</p>
        <button
          onClick={() => navigate(-1)}
          className="text-indigo-400 hover:text-indigo-300 hover:underline flex items-center gap-2"
        >
          <ChevronLeft size={20} />
          Go back
        </button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-xl font-semibold text-slate-400">
        Product not found
      </div>
    );
  }

  const images = product.images?.length
    ? product.images
    : ['/placeholder.png'];

  const isOutOfStock = product.countInStock === 0;

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login?redirect=/');
      return;
    }

    if (isOutOfStock || adding) return;
    
    try {
      setAdding(true);
      setCartError(null);
      await addToCart(product._id, quantity);
      setAdding(false);
    } catch (err) {
      setCartError(err.message || 'Failed to add to cart');
      setAdding(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-indigo-900/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-900/10 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-indigo-400 mb-6 transition-colors group"
        >
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to results
        </button>

        <div className="bg-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-800 overflow-hidden shadow-2xl shadow-black/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            
            {/* Images Section */}
            <div className="p-6 bg-slate-900/30 border-b md:border-b-0 md:border-r border-slate-800">
              <div className="aspect-square rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 mb-4 relative group">
                <img
                  src={images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent pointer-events-none"></div>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImage === index
                        ? 'border-indigo-500 ring-2 ring-indigo-500/20'
                        : 'border-slate-800 hover:border-slate-600 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details Section */}
            <div className="p-6 flex flex-col h-full">
              <div className="mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-900/30 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider">
                  <Sparkles size={12} />
                  {formatCategory(product.category)}
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl font-black text-white mt-2 mb-2 leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1 bg-slate-950/50 px-2 py-1 rounded-lg border border-slate-800">
                  <Star size={14} className="fill-yellow-500 text-yellow-500" />
                  <span className="font-bold text-slate-200 text-sm">{product.rating}</span>
                </div>
                <span className="text-slate-500 text-xs">
                  {product.numReviews} verified reviews
                </span>
              </div>

              <div className="prose prose-invert prose-slate max-w-none mb-6 flex-grow">
                <p className="text-slate-400 text-base leading-relaxed line-clamp-6">
                  {product.description}
                </p>
              </div>

              {/* Price & Stock */}
              <div className="mt-auto pt-6 border-t border-slate-800">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                  <div>
                    <p className="text-slate-500 text-xs font-medium mb-1">Price</p>
                    <div className="text-3xl font-black text-white">
                      ${product.price.toFixed(2)}
                    </div>
                  </div>
                  
                  {isOutOfStock ? (
                    <div className="flex items-center gap-2 text-red-400 bg-red-950/20 px-3 py-1.5 rounded-lg border border-red-900/50 text-sm">
                      <XCircle size={18} />
                      <span className="font-bold">Out of Stock</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-emerald-400 bg-emerald-950/20 px-3 py-1.5 rounded-lg border border-emerald-900/50 text-sm">
                      <CheckCircle size={18} />
                      <span className="font-bold">In Stock ({product.countInStock})</span>
                    </div>
                  )}
                </div>

                {cartError && (
                  <div className="mb-4 p-3 bg-red-950/30 border border-red-900/50 rounded-xl text-red-400 text-sm">
                    {cartError}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3">
                  {!isOutOfStock && (
                    <div className="w-full sm:w-28">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                        Quantity
                      </label>
                      <div className="relative">
                        <select
                          value={quantity}
                          onChange={(e) => setQuantity(Number(e.target.value))}
                          className="w-full appearance-none bg-slate-950 border border-slate-800 text-white rounded-xl px-3 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none cursor-pointer font-medium text-sm"
                        >
                          {[...Array(Math.min(product.countInStock, 10)).keys()].map((x) => (
                            <option key={x + 1} value={x + 1}>{x + 1}</option>
                          ))}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                          <ChevronDownIcon size={14} />
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    disabled={isOutOfStock || adding}
                    onClick={handleAddToCart}
                    className={`flex-1 py-3 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all shadow-lg ${
                      isOutOfStock
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed shadow-none'
                        : adding
                        ? 'bg-indigo-500 text-white cursor-wait'
                        : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-900/30 hover:shadow-indigo-900/50 hover:-translate-y-0.5'
                    }`}
                  >
                    {adding ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        Adding...
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={20} />
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
