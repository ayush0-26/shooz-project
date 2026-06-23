import express from 'express';
import { createOrder, getUserOrders, getAllOrders, updateOrderStatus } from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();


router.get('/admin/all', getAllOrders);
router.put('/admin/status/:id', updateOrderStatus);


router.use(protect);
router.post('/create', createOrder);
router.get('/my-orders', getUserOrders);

export default router;
