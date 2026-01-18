import express from 'express';
import { protect } from '../../middleware/middleware.js';
import {
  getUserCart,
  addItem,
  updateItem,
  removeItem,
} from './cart.controller.js';

const router = express.Router();

/**
 * All cart routes require authentication
 */
router.use(protect);

/**
 * GET   /api/cart        → fetch cart
 * POST  /api/cart        → add item
 */
router.route('/')
  .get(getUserCart)
  .post(addItem);

/**
 * PUT    /api/cart/:productId → update quantity
 * DELETE /api/cart/:productId → remove item
 */
router.route('/:productId')
  .put(updateItem)
  .delete(removeItem);

export default router;
