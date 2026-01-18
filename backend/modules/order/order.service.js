import stripe from '../../utils/stripe.js';
import Cart from '../../models/Cart.js';
import Order from '../../models/Order.js';

/**
 * Create order after successful Stripe Checkout
 */
export const createOrderFromStripeSession = async (
  userId,
  sessionId
) => {
  // 1️⃣ Retrieve Stripe session (SECURITY CHECK)
  const session = await stripe.checkout.sessions.retrieve(sessionId);

  if (session.payment_status !== 'paid') {
    throw new Error('Payment not completed');
  }

  // 2️⃣ Fetch user's cart
  const cart = await Cart.findOne({ user: userId }).populate(
    "items.product",
    "name price images"
  );

  if (!cart || cart.items.length === 0) {
    throw new Error("Cart is empty");
  }

  // 3️⃣ Create order items snapshot
  const orderItems = cart.items.map((item) => ({
    product: item.product._id,
    name: item.product.name,
    price: item.price,
    quantity: item.quantity,
    image:
      item.product.images && item.product.images.length > 0
        ? item.product.images[0]
        : null,
  }));

  // 4️⃣ Create Order
  const order = await Order.create({
    user: userId,
    orderItems,

    paymentResult: {
      id: session.payment_intent,
      status: session.payment_status,
      email: session.customer_details?.email,
    },

    itemsPrice: cart.totalPrice,
    taxPrice: Number((cart.totalPrice * 0.15).toFixed(2)),
    totalPrice: Number(
      (cart.totalPrice * 1.15).toFixed(2)
    ),

    isPaid: true,
    paidAt: new Date(),
  });

  // 5️⃣ Clear cart
  cart.items = [];
  await cart.save();

  return order;
};

export const getUserOrders = async (userId) => {
  return Order.find({ user: userId })
    .sort({ createdAt: -1 })
    .lean();
};

/**
 * Fetch single order (ownership enforced)
 */
export const getOrderById = async (orderId, userId) => {
  const order = await Order.findOne({
    _id: orderId,
    user: userId,
  }).lean();

  if (!order) {
    throw new Error('Order not found');
  }

  return order;
};