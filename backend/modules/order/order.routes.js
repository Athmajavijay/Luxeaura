import express from 'express';
import { protect } from '../../middleware/middleware.js';
import { createOrderAfterStripe,getMyOrders,getOrderById } from './order.controller.js';

const router = express.Router();

router.post('/stripe-success', protect, createOrderAfterStripe);

// Order history
router.get('/my', protect, getMyOrders);

// Single order
router.get('/:id', protect, getOrderById);

export default router;
