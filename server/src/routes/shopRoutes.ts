import express from 'express';
import { getProducts, getProductById, getCart, addToCart, createOrder, getOrders } from '../controllers/shopController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/products', getProducts);
router.get('/products/:id', getProductById);

router.route('/cart').get(protect, getCart).post(protect, addToCart);
router.route('/orders').get(protect, getOrders).post(protect, createOrder);

export default router;
