import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// For Phase 3: We will add interceptors here to attach the JWT token
export const fetchProducts = (params) => API.get('/products', { params });
export const fetchProductById = (id) => API.get(`/products/${id}`);

export const fetchCart = () => API.get('/cart');
export const addToCartAPI = (productId, qty = 1) =>
  API.post('/cart', { productId, qty });
export const updateCartItemAPI = (productId, qty) =>
  API.put(`/cart/${productId}`, { qty });
export const removeCartItemAPI = (productId) =>
  API.delete(`/cart/${productId}`);
export default API;

export const createCheckoutSession = () =>
  API.post('/checkout/create-session');
export const fetchMyOrders = () => API.get('/orders/my');
export const fetchOrderById = (id) =>
  API.get(`/orders/${id}`);