import * as checkoutService from './checkout.service.js';

export const createCheckoutSession = async (req, res) => {
  try {
    const session = await checkoutService.createCheckoutSession(
      req.user._id
    );

    res.json({ url: session.url });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
