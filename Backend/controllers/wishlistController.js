import Wishlist from '../models/Wishlist.js';
import Product from '../models/Product.js';

// Add product to wishlist
export const addToWishlist = async (req, res) => {
    try {
        const { productId } = req.body;

        // Verify product exists
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        // Find or create user's wishlist
        let wishlist = await Wishlist.findOne({ user: req.user._id });
        if (!wishlist) {
            wishlist = new Wishlist({ user: req.user._id, products: [] });
        }

        // Check if product is already in wishlist
        const productExists = wishlist.products.some(p => p.toString() === productId);
        if (productExists) {
            return res.status(200).json({ message: 'Product already in wishlist', wishlist });
        }

        wishlist.products.push(productId);
        await wishlist.save();

        const populatedWishlist = await Wishlist.findById(wishlist._id).populate('products');
        res.status(200).json({ message: 'Product added to wishlist successfully!', wishlist: populatedWishlist });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Remove product from wishlist
export const removeFromWishlist = async (req, res) => {
    try {
        const { productId } = req.params;

        let wishlist = await Wishlist.findOne({ user: req.user._id });
        if (!wishlist) {
            return res.status(404).json({ message: 'Wishlist not found' });
        }

        const productIndex = wishlist.products.indexOf(productId);
        if (productIndex === -1) {
            return res.status(404).json({ message: 'Product not found in wishlist' });
        }

        wishlist.products.splice(productIndex, 1);
        await wishlist.save();

        const populatedWishlist = await Wishlist.findById(wishlist._id).populate('products');
        res.status(200).json({ message: 'Product removed from wishlist successfully!', wishlist: populatedWishlist });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Get user's wishlist
export const getWishlist = async (req, res) => {
    try {
        let wishlist = await Wishlist.findOne({ user: req.user._id }).populate('products');
        if (!wishlist) {
            wishlist = new Wishlist({ user: req.user._id, products: [] });
            await wishlist.save();
        }
        res.status(200).json(wishlist);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
