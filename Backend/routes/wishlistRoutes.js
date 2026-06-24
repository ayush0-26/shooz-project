import express from 'express';
import { addToWishlist, removeFromWishlist, getWishlist } from '../controllers/wishlistController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();


router.use(protect);

router.post('/add', addToWishlist);
router.delete('/remove/:productId', removeFromWishlist);
router.get('/', getWishlist);

export default router;
