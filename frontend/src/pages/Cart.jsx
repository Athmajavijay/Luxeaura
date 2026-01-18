import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, ShoppingBag, ArrowRight, ChevronDown, Sparkles, ImageOff, Lock } from "lucide-react";

const CartPage = () => {
  const contextValue = useContext(CartContext) || {};
  const {
    cart = null,
    updateQty = () => console.warn("updateQty not implemented"),
    removeItem = () => console.warn("removeItem not implemented"),
    loading = false,
  } = contextValue;

  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-950">
        <div className="animate-spin h-12 w-12 border-4 border-slate-800 border-t-indigo-600 rounded-full" />
      </div>
    );
  }

  const items = cart?.items || [];
  const totalPrice = cart?.totalPrice || 0;
  const tax = cart?.tax || 0;
  const finalTotal = cart?.finalTotal || 0;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-indigo-900/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-900/10 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-900/50 rounded-full mb-5 border border-slate-800 shadow-xl shadow-black/20">
            <ShoppingBag size={32} className="text-slate-500" />
          </div>
          <h2 className="text-2xl font-black text-white mb-2">Your cart is empty</h2>
          <p className="text-slate-400 mb-6 max-w-sm mx-auto text-sm">
            Looks like you haven't added anything to your cart yet. 
            Explore our collection and find something you love.
          </p>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-900/30 hover:shadow-indigo-900/50 hover:-translate-y-0.5 text-sm"
          >
            <Sparkles size={18} />
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-indigo-900/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-900/10 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h1 className="text-2xl md:text-3xl font-black text-white mb-6 flex items-center gap-2">
          <ShoppingBag className="text-indigo-500" size={28} />
          Shopping Cart
          <span className="text-base font-medium text-slate-500 mt-1">({items.length})</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-3">
            {items?.map((item) => {
              if (!item?.product) return null;
              
              const price = typeof item.product.price === 'number' ? item.product.price : 0;
              const hasImage = item.product.images && item.product.images.length > 0;
              const imageUrl = hasImage ? item.product.images[0] : null;

              return (
                <div
                  key={item.product._id}
                  className="group bg-slate-900/70 p-3 sm:p-4 rounded-xl border border-slate-800 hover:border-slate-700 transition-all flex gap-3 sm:gap-5 items-start shadow-lg shadow-black/10"
                >
                  {/* Image */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={item.product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.onerror = null; 
                          e.target.src = "https://via.placeholder.com/150?text=No+Image";
                        }}
                      />
                    ) : (
                      <ImageOff className="text-slate-600" size={24} />
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <Link
                          to={`/product/${item.product._id}`}
                          className="font-bold text-base sm:text-lg text-white hover:text-indigo-400 transition-colors line-clamp-2 leading-tight"
                        >
                          {item.product.name || "Unknown Product"}
                        </Link>
                        <span className="font-bold text-lg text-indigo-400 hidden sm:block whitespace-nowrap">
                          ${(price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                      
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Unit Price: ${price.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3 sm:mt-0">
                      {/* Quantity Selector */}
                      <div className="relative w-20 sm:w-24">
                        <select
                          value={item.quantity}
                          onChange={(e) => updateQty(item.product._id, e.target.value)}
                          className="w-full appearance-none bg-slate-950 border border-slate-800 text-slate-200 text-xs sm:text-sm rounded-lg pl-2.5 pr-7 py-1.5 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none cursor-pointer font-medium"
                        >
                          {[...Array(item.product.countInStock || 1).keys()].map(
                            (x) => (
                              <option key={x + 1}>{x + 1}</option>
                            )
                          )}
                        </select>
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                          <ChevronDown size={12} />
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                         {/* Mobile Total Price */}
                         <span className="font-bold text-base text-indigo-400 sm:hidden">
                          ${(price * item.quantity).toFixed(2)}
                        </span>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeItem(item.product._id)}
                          className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-950/20 rounded-lg transition-all"
                          title="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-slate-900/70 p-5 rounded-2xl border border-slate-800 sticky top-24 shadow-xl shadow-black/20">
              <h2 className="text-lg font-bold text-white mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Subtotal</span>
                  <span className="text-slate-200 font-medium">${totalPrice?.toFixed(2) || "0.00"}</span>
                </div>
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Tax (15%)</span>
                  <span className="text-slate-200 font-medium">${tax?.toFixed(2) || "0.00"}</span>
                </div>
                <div className="h-px bg-slate-800 my-3"></div>
                <div className="flex justify-between items-end">
                  <span className="text-slate-200 font-bold text-base">Total</span>
                  <span className="text-2xl font-black text-white">${finalTotal?.toFixed(2) || "0.00"}</span>
                </div>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-500 shadow-lg shadow-indigo-900/30 hover:shadow-indigo-900/50 hover:-translate-y-0.5 transition-all group text-sm sm:text-base"
              >
                Proceed to Checkout 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <p className="text-center text-[10px] text-slate-500 mt-3 flex items-center justify-center gap-1">
                <Lock size={10} />
                Secure Checkout
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
