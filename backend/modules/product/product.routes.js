import express from 'express';
import { getProducts, getSingleProduct } from './product.controller.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getSingleProduct);

export default router;