import stripe from '../../utils/stripe.js';
import Cart from '../../models/Cart.js';
import Product from '../../models/Product.js';

export const createCheckoutSession = async (userId) => {
  // 1️⃣ Fetch cart
  const cart = await Cart.findOne({ user: userId }).populate(
    'items.product',
    'name price countInStock'
  );

  if (!cart || cart.items.length === 0) {
    throw new Error('Cart is empty');
  }

  // 2️⃣ Validate stock (VERY IMPORTANT)
  for (const item of cart.items) {
    const product = item.product;
    if (item.quantity > product.countInStock) {
      throw new Error(`Not enough stock for ${product.name}`);
    }
  }

  // 3️⃣ Convert cart items → Stripe line items
  const lineItems = cart.items.map((item) => ({
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.product.name,
      },
      unit_amount: Math.round(item.price * 100), // cents
    },
    quantity: item.quantity,
  }));

  // 4️⃣ Create Stripe Checkout Session
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',

    line_items: lineItems,

    success_url: `${process.env.FRONTEND_URL}/order/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.FRONTEND_URL}/cart`,

    metadata: {
      userId: userId.toString(),
      cartId: cart._id.toString(),
    },
  });

  return session;
};
