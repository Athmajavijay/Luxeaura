import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchOrderById } from '../services/api.js';
import {
  Package,
  Calendar,
  MapPin,
  ChevronLeft,
  ShoppingBag,
  CreditCard,
  CheckCircle,
  Truck,
  Sparkles,
  ImageOff,
} from "lucide-react";

const OrderDetailsPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const { data } = await fetchOrderById(id);
        setOrder(data);
      } catch (err) {
        console.error("Failed to load order", err);
      } finally {
        setLoading(false);
      }
    };
    loadOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-950">
        <div className="animate-spin h-12 w-12 border-4 border-slate-800 border-t-indigo-600 rounded-full" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <p className="text-xl text-slate-400 font-bold mb-4">Order not found</p>
        <Link to="/order" className="text-indigo-400 hover:underline">
          Return to Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-indigo-900/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-900/10 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <Link
          to="/order"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-indigo-400 mb-8 transition-colors group"
        >
          <ChevronLeft
            size={20}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Orders
        </Link>

        <div className="bg-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-800 overflow-hidden shadow-2xl shadow-black/50">
          {/* Header */}
          <div className="p-6 md:p-8 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-indigo-900/30 rounded-xl text-indigo-400 border border-indigo-500/20">
                  <Package size={24} />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">
                    Order Details
                  </h1>
                  <p className="text-slate-400 text-sm font-mono">
                    #{order._id}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-slate-500 text-xs uppercase font-bold tracking-wider mb-1">
                  Date Placed
                </p>
                <div className="flex items-center gap-2 text-slate-300">
                  <Calendar size={14} />
                  <span className="font-medium">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="h-8 w-px bg-slate-800 hidden md:block"></div>
              <div className="text-right">
                <p className="text-slate-500 text-xs uppercase font-bold tracking-wider mb-1">
                  Status
                </p>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                    order.status === "Delivered"
                      ? "bg-emerald-950/30 text-emerald-400 border-emerald-900/50"
                      : "bg-amber-950/30 text-amber-400 border-amber-900/50"
                  }`}
                >
                  {order.status === "Delivered" ? (
                    <CheckCircle size={12} />
                  ) : (
                    <Truck size={12} />
                  )}
                  {order.status}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-800">
            {/* Order Items */}
            <div className="md:col-span-2 p-6 md:p-8">
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <ShoppingBag size={18} className="text-indigo-500" />
                Items Purchased
              </h2>

              <div className="space-y-4">
                {order.orderItems.map((item, index) => (
                  <div
                    key={`${item.product}-${index}`}
                    className="flex gap-4 items-center p-3 rounded-xl hover:bg-slate-900/50 transition-colors border border-transparent hover:border-slate-800"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-950 border border-slate-800 flex-shrink-0">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src =
                              "https://via.placeholder.com/150?text=No+Image";
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-slate-800">
                          <ImageOff className="text-slate-600" size={24} />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-slate-200 line-clamp-1">
                        {item.name}
                      </h3>
                      <p className="text-slate-500 text-sm">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-white">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-slate-500 text-xs">
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="p-6 md:p-8 bg-slate-950/30">
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <CreditCard size={18} className="text-indigo-500" />
                Payment Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Subtotal</span>
                  <span className="text-slate-200 font-medium">
                    ${order.itemsPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Shipping</span>
                  <span className="text-emerald-400 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Tax (15%)</span>
                  <span className="text-slate-200 font-medium">
                    ${order.taxPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="h-px bg-slate-800 my-6"></div>

              <div className="mb-6">
                <p className="text-slate-500 text-xs uppercase font-bold tracking-wider mb-1">
                  Total Amount
                </p>
                <div className="text-3xl font-black text-white">
                  ${order.totalPrice.toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsPage;
