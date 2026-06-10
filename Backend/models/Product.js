import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  brand: { type: String, required: true, trim: true },
  price: { type: Number, required: true },
  category: { 
    type: String, 
    required: true,
    enum: [
      "Athletic Footwear",
      "Boots for Every Occasion",
      "Luxury Leather Shoes",
      "Sandals & Slides",
      "Sneakerhead's Haven"
    ] 
  },
  image: { type: String, required: true } 
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
export default Product;