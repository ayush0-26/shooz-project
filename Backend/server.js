import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js'; 
import authRoutes from './routes/authRoutes.js'; 
import productRoutes from './routes/productRoutes.js';

dotenv.config();

const app = express();

connectDB();


app.use(cors());
app.use(express.json());
app.use('/api/products', productRoutes);
app.use('/uploads', express.static('uploads'));

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.send(' Shoes Backend Server is Running Smoothly!');
});
app.listen(PORT, () => {
   console.log(`server running on port http://localhost:${PORT}`);

});