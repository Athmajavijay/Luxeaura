import * as orderService from './order.service.js';

export const createOrderAfterStripe = async (req, res) => {
  try {
    const { sessionId } = req.body;

    if (!sessionId) {
      return res.status(400).json({
        message: 'Stripe session ID is required',
      });
    }

    const order = await orderService.createOrderFromStripeSession(
      req.user._id,
      sessionId
    );

    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * GET /api/orders/my
 * Get logged-in user's order history
 */
export const getMyOrders = async (req, res) => {
  try {
    const orders = await orderService.getUserOrders(req.user._id);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET /api/orders/:id
 * Get single order (protected)
 */
export const getOrderById = async (req, res) => {
  try {
    const order = await orderService.getOrderById(
      req.params.id,
      req.user._id
    );
    res.json(order);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

