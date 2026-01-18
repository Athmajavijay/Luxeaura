import mongoose from 'mongoose';
import Cart from '../../models/Cart.js';
import Product from '../../models/Product.js';

/**
 * READ-ONLY: Fetch cart for user
 * ❌ Does NOT create cart (important REST principle)
 */
export const getCart = async (userId) => {
  return Cart.findOne({ user: userId })
    .populate("items.product", "name price images countInStock")
    .lean();
};

/**
 * Centralized pricing logic
 * Keeps controllers thin and consistent
 */
export const calculateTotals = (cart) => {
  const tax = Number((cart.totalPrice * 0.15).toFixed(2));
  const finalTotal = Number(
    (cart.totalPrice + tax).toFixed(2)
  );

  return { tax, finalTotal };
};

/**
 * ADD ITEM TO CART
 * Uses MongoDB transaction to prevent race conditions
 */
export const addToCart = async (userId, productId, quantity) => {
  if (quantity < 1) {
    throw new Error('Quantity must be at least 1');
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const product = await Product.findById(productId).session(session);

    if (!product) throw new Error('Product not found');
    if (quantity > product.countInStock) {
      throw new Error(`Only ${product.countInStock} items in stock`);
    }

    let cart = await Cart.findOne({ user: userId }).session(session);

    // Create cart only on mutation
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (itemIndex > -1) {
      const newQty = cart.items[itemIndex].quantity + quantity;

      if (newQty > product.countInStock) {
        throw new Error('Cannot exceed available stock');
      }

      cart.items[itemIndex].quantity = newQty;
    } else {
      cart.items.push({
        product: productId,
        quantity,
        price: product.price,
      });
    }

    await cart.save({ session });
    await session.commitTransaction();

    return getCart(userId);
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};

/**
 * UPDATE ITEM QUANTITY
 */
export const updateItemQty = async (userId, productId, quantity) => {
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new Error('Quantity must be a positive integer');
  }

  const product = await Product.findById(productId);
  if (!product) throw new Error('Product not found');
  if (quantity > product.countInStock) {
    throw new Error('Not enough stock available');
  }

  const cart = await Cart.findOne({ user: userId });
  if (!cart) throw new Error('Cart not found');

  const item = cart.items.find(
    (item) => item.product.toString() === productId
  );

  if (!item) throw new Error('Item not in cart');

  // Update quantity and price snapshot
  item.quantity = quantity;
  item.price = product.price;

  await cart.save();
  return getCart(userId);
};

/**
 * REMOVE ITEM FROM CART
 */
export const removeItem = async (userId, productId) => {
  const cart = await Cart.findOne({ user: userId });
  if (!cart) throw new Error('Cart not found');

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId
  );

  await cart.save();
  return getCart(userId);
};
