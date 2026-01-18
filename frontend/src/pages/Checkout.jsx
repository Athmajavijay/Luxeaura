import { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { createCheckoutSession } from '../services/api.js';
import { ShieldCheck, CreditCard, Lock, Sparkles, Loader2, Info } from 'lucide-react';

const CheckoutPage = () => {
  const { cartItems, totalPrice, itemsPrice, taxPrice, loading } = useContext(CartContext);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleCheckout = async () => {
    try {
      setSubmitting(true);
      setError(null);

      const { data } = await createCheckoutSession();

      // Redirect to Stripe Checkout
      window.location.href = data.url;
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to start checkout. Please try again or contact support.'
      );
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-950">
        <div className="animate-spin h-12 w-12 border-4 border-slate-800 border-t-indigo-600 rounded-full" />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
          <p className="text-slate-400">Add some items before proceeding to checkout.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 py-8 px-4 relative overflow-hidden flex items-center justify-center">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-indigo-900/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-900/10 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-xl w-full relative z-10">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-900/30 text-indigo-500 rounded-xl mb-3 border border-indigo-500/20 shadow-lg shadow-indigo-900/20">
            <Lock size={24} />
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">Secure Checkout</h1>
          <p className="text-slate-400 mt-1 flex items-center justify-center gap-1.5 text-sm">
            <ShieldCheck size={14} />
            Encrypted by Stripe
          </p>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-800 shadow-2xl shadow-black/50 overflow-hidden">
          <div className="p-5 sm:p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Sparkles className="text-indigo-500" size={18} />
              Order Summary
            </h2>

            {/* Order Items */}
            <div className="space-y-3 mb-6 max-h-52 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent pr-2">
              {cartItems.map((item) => (
                <div key={item.product._id} className="flex gap-3 items-center bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/50">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-900 flex-shrink-0 border border-slate-800">
                    {item.product.images && item.product.images.length > 0 ? (
                       <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    ) : (
                       <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-600 text-[10px]">No Img</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-200 text-sm line-clamp-2 leading-tight">{item.product.name}</h3>
                    <p className="text-slate-500 text-xs mt-0.5">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right pl-2">
                    <p className="font-bold text-indigo-400 text-sm">
                      ${((item.price || item.product.price || 0) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-6 border-t border-slate-800">
              <div className="flex justify-between text-slate-400 text-sm">
                <span>Subtotal</span>
                <span>${itemsPrice?.toFixed(2) || "0.00"}</span>
              </div>
              <div className="flex justify-between text-slate-400 text-sm">
                <span>Tax (15%)</span>
                <span>${taxPrice?.toFixed(2) || "0.00"}</span>
              </div>
              <div className="flex justify-between items-center font-bold text-lg text-white pt-2 border-t border-slate-800/50 mt-2">
                <span>Total Amount</span>
                <span className="text-2xl">${totalPrice?.toFixed(2) || "0.00"}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-950/50 p-5 sm:p-6 border-t border-slate-800">
             {error && (
              <div className="mb-4 p-3 bg-red-950/30 border border-red-900/50 rounded-xl flex items-start gap-2 text-red-400 text-xs sm:text-sm">
                <Info size={16} className="flex-shrink-0 mt-0.5" />
                <p>{error}</p>
              </div>
            )}

            <button
              onClick={handleCheckout}
              disabled={submitting}
              className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-bold text-base sm:text-lg hover:bg-indigo-500 shadow-lg shadow-indigo-900/30 hover:shadow-indigo-900/50 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2.5 disabled:opacity-70 disabled:hover:translate-y-0 disabled:cursor-wait"
            >
              {submitting ? (
                <>
                  <Loader2 size={22} className="animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard size={22} />
                  Pay with Stripe
                </>
              )}
            </button>
            
            <p className="text-center text-[10px] sm:text-xs text-slate-500 mt-3 flex items-center justify-center gap-1">
              <Lock size={10} />
              Payments are secure and encrypted
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
