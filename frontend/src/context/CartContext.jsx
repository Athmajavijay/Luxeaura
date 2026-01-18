import { createContext, useEffect, useState } from "react";
import {
  fetchCart,
  addToCartAPI,
  updateCartItemAPI,
  removeCartItemAPI,
} from "../services/api.js";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  /**
   * Load cart on app startup / login
   */
  const loadCart = async () => {
    try {
      setLoading(true);
      const { data } = await fetchCart();
      setCart(data);
    } catch (error) {
      console.error("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  /**
   * Add item to cart
   */
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const addToCart = async (productId, qty = 1) => {
    try {
      const { data } = await addToCartAPI(productId, qty);
      setCart(data);

      // ✅ success feedback
      setToast({
        type: "success",
        message: "Added to cart",
      });
    } catch (err) {
      setToast({
        type: "error",
        message: err.response?.data?.message || "Failed to add to cart",
      });
      throw err;
    }
  };

  /**
   * Update quantity
   */
  const updateQty = async (productId, qty) => {
    const { data } = await updateCartItemAPI(productId, qty);
    setCart(data);
  };

  /**
   * Remove item
   */
  const removeItem = async (productId) => {
    const { data } = await removeCartItemAPI(productId);
    setCart(data);
  };

  /**
   * Clear cart locally and reload from backend (used on logout / checkout)
   */
  const clearCart = async () => {
    setCart(null);
    // Reload cart from backend to sync with server state
    await loadCart();
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartItems: cart?.items || [],
        itemsPrice: cart?.totalPrice || 0,
        taxPrice: cart?.tax || 0,
        totalPrice: cart?.finalTotal || 0,
        addToCart,
        updateQty,
        removeItem,
        clearCart,
        loading,
        toast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
