import { useEffect, useContext, useState, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import API from '../services/api';
import { CartContext } from '../context/CartContext';
import { CheckCircle, ArrowRight, ShoppingBag, Package } from 'lucide-react';

const OrderSuccessPage = () => {
  const [params] = useSearchParams();
  const sessionId = params.get('session_id');
  const { clearCart } = useContext(CartContext);
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(true);
  const hasCreatedOrder = useRef(false);

  useEffect(() => {
    const createOrder = async () => {
      if (!sessionId || hasCreatedOrder.current) {
        setLoading(false);
        return;
      }

      hasCreatedOrder.current = true;

      try {
        const { data } = await API.post('/orders/stripe-success', {
          sessionId,
        });
        
        if (data && data._id) {
          setOrderId(data._id);
        }
        
        // Clear frontend cart state
        clearCart();
      } catch (error) {
        console.error("Order creation failed", error);
      } finally {
        setLoading(false);
      }
    };

    createOrder();
  }, [sessionId, clearCart]);

  if (loading) {
     return (
      <div className="flex justify-center items-center min-h-screen bg-slate-950">
        <div className="animate-spin h-10 w-10 border-4 border-slate-800 border-t-indigo-600 rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-emerald-900/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-indigo-900/10 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-xl p-6 md:p-8 rounded-2xl border border-slate-800 shadow-2xl text-center max-w-md w-full relative z-10 transition-all hover:border-slate-700">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-900/20 text-emerald-400 rounded-full mb-6 border border-emerald-500/20 shadow-lg shadow-emerald-900/20 animate-bounce-slow">
            <CheckCircle size={32} strokeWidth={3} />
          </div>
          
          <h1 className="text-2xl md:text-3xl font-black text-white mb-3 tracking-tight">
            Order Placed!
          </h1>
          
          <p className="text-slate-400 mb-6 text-base">
            Thank you for your purchase. We've received your order and will begin processing it right away.
          </p>

          {orderId && (
            <div className="bg-slate-950 rounded-xl p-3 mb-6 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-500 text-xs font-medium">Order ID</span>
              <span className="text-white font-mono font-bold tracking-wider text-sm">#{orderId.slice(-8).toUpperCase()}</span>
            </div>
          )}

          <div className="space-y-3">
             {orderId ? (
                <Link
                  to={`/order/${orderId}`}
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-500 shadow-lg shadow-indigo-900/30 hover:shadow-indigo-900/50 hover:-translate-y-0.5 transition-all group text-sm"
                >
                  <Package size={18} />
                  View Order Details
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
             ) : (
                <Link
                  to="/order"
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-500 shadow-lg shadow-indigo-900/30 hover:shadow-indigo-900/50 hover:-translate-y-0.5 transition-all group text-sm"
                >
                  <Package size={18} />
                  View My Orders
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
             )}

            <Link
              to="/"
              className="w-full bg-slate-800 text-slate-300 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-700 hover:text-white transition-all group text-sm"
            >
              <ShoppingBag size={18} />
              Continue Shopping
            </Link>
          </div>
        </div>
    </div>
  );
};

export default OrderSuccessPage;
