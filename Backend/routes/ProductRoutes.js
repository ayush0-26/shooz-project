import express from 'express';
import multer from 'multer';
import path from 'path';
import { createProduct, getAllProducts, updateProduct, deleteProduct } from '../controllers/productController.js';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => { cb(null, 'uploads/'); },
  filename: (req, file, cb) => { cb(null, Date.now() + path.extname(file.originalname)); }
});
const upload = multer({ storage });

router.post('/add', upload.single('image'), createProduct);
router.get('/all', getAllProducts);
router.put('/update/:id', upload.single('image'), updateProduct); // 👈 Added Update Route endpoint
router.delete('/delete/:id', deleteProduct);

export default router;