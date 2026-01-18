import * as cartService from './cart.service.js';

/**
 * GET USER CART
 */
export const getUserCart = async (req, res) => {
  try {
    const cart = await cartService.getCart(req.user._id);

    if (!cart) {
      return res.json({
        items: [],
        totalQty: 0,
        totalPrice: 0,
        tax: 0,
        finalTotal: 0,
      });
    }

    const totals = cartService.calculateTotals(cart);

    res.json({
      ...cart,
      ...totals,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * ADD ITEM
 */
export const addItem = async (req, res) => {
  try {
    const { productId, qty } = req.body;

    const cart = await cartService.addToCart(
      req.user._id,
      productId,
      Number(qty)
    );

    const totals = cartService.calculateTotals(cart);

    res.json({ ...cart, ...totals });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * UPDATE ITEM QUANTITY
 */
export const updateItem = async (req, res) => {
  try {
    const { qty } = req.body;
    const { productId } = req.params;

    const cart = await cartService.updateItemQty(
      req.user._id,
      productId,
      Number(qty)
    );

    const totals = cartService.calculateTotals(cart);

    res.json({ ...cart, ...totals });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * REMOVE ITEM
 */
export const removeItem = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await cartService.removeItem(
      req.user._id,
      productId
    );

    const totals = cartService.calculateTotals(cart);

    res.json({ ...cart, ...totals });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
