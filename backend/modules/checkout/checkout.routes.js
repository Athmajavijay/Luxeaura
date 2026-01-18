import express from 'express';
import { protect } from '../../middleware/middleware.js';
import { createCheckoutSession } from './checkout.controller.js';

const router = express.Router();
/**
 * POST /api/checkout/create-session
 * Protected route
 */
router.post('/create-session', protect, createCheckoutSession);

export default router;
