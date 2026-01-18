import { useEffect, useState } from 'react';
import { fetchMyOrders } from '../services/api.js';
import { Link } from 'react-router-dom';
import { Package, ChevronRight, ShoppingBag, Calendar, Clock, Sparkles, CheckCircle, Truck } from 'lucide-react';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const { data } = await fetchMyOrders();
        setOrders(data);
      } catch (err) {
        setError('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-950">
        <div className="animate-spin h-12 w-12 border-4 border-slate-800 border-t-indigo-600 rounded-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 text-center">
        <p className="text-red-400 font-semibold mb-4">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="text-indigo-400 hover:underline"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-900/50 rounded-full mb-6 border border-slate-800">
          <Package size={32} className="text-slate-500" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">No orders yet</h2>
        <p className="text-slate-400 mb-6">Looks like you haven&apos;t placed any orders yet.</p>
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-900/30"
        >
          <Sparkles size={18} />
          Start Shopping
        </Link>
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
        <h1 className="text-3xl font-black text-white mb-8 flex items-center gap-3">
          <Package className="text-indigo-500" />
          My Orders
        </h1>

        <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-950/50 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-slate-800/30 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-mono text-indigo-400 font-medium">#{order._id.slice(-8).toUpperCase()}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-slate-300">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-slate-500" />
                        {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-bold text-white text-lg">
                        ${order.totalPrice.toFixed(2)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                        order.status === 'Delivered' 
                          ? 'bg-emerald-950/30 text-emerald-400 border-emerald-900/50' 
                          : 'bg-amber-950/30 text-amber-400 border-amber-900/50'
                      }`}>
                         {order.status === 'Delivered' ? <CheckCircle size={12} /> : <Truck size={12} />}
                         {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link
                        to={`/order/${order._id}`}
                        className="inline-flex items-center gap-1 text-sm font-bold text-indigo-400 hover:text-indigo-300 transition-colors"
                      >
                        View Details
                        <ChevronRight size={16} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderHistoryPage;
