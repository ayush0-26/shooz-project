import express from 'express';
import { addToCart, getCart, updateQuantity, removeFromCart, clearCart } from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply authentication protection to all cart routes
router.use(protect);

router.post('/add', addToCart);
router.get('/', getCart);
router.put('/update', updateQuantity);
router.delete('/remove/:productId', removeFromCart);
router.delete('/clear', clearCart);

export default router;
