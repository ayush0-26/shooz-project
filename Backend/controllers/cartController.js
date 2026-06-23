import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

// Add product to cart
export const addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const qty = Number(quantity) || 1;

        
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        
        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            cart = new Cart({ user: req.user._id, items: [] });
        }

       
        const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

        if (itemIndex > -1) {
            cart.items[itemIndex].quantity += qty;
        } else {
            cart.items.push({ product: productId, quantity: qty });
        }

        await cart.save();
        
        
        const populatedCart = await Cart.findById(cart._id).populate('items.product');
        res.status(200).json({ message: 'Product added to cart successfully!', cart: populatedCart });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Get user's cart
export const getCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
        if (!cart) {
            cart = new Cart({ user: req.user._id, items: [] });
            await cart.save();
        }
        res.status(200).json(cart);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};


export const updateQuantity = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const targetQty = Number(quantity);

        if (isNaN(targetQty)) {
            return res.status(400).json({ message: 'Quantity must be a valid number' });
        }

        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

        if (itemIndex === -1) {
            return res.status(404).json({ message: 'Product not found in cart' });
        }

        if (targetQty <= 0) {
            // Remove the product if quantity is set to 0 or negative
            cart.items.splice(itemIndex, 1);
        } else {
            cart.items[itemIndex].quantity = targetQty;
        }

        await cart.save();

        const populatedCart = await Cart.findById(cart._id).populate('items.product');
        res.status(200).json({ message: 'Cart quantity updated successfully!', cart: populatedCart });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Remove a product from cart
export const removeFromCart = async (req, res) => {
    try {
        const { productId } = req.params;

        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
        if (itemIndex === -1) {
            return res.status(404).json({ message: 'Product not found in cart' });
        }

        cart.items.splice(itemIndex, 1);
        await cart.save();

        const populatedCart = await Cart.findById(cart._id).populate('items.product');
        res.status(200).json({ message: 'Product removed from cart successfully!', cart: populatedCart });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Clear all items from cart
export const clearCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            cart = new Cart({ user: req.user._id, items: [] });
        } else {
            cart.items = [];
        }

        await cart.save();
        res.status(200).json({ message: 'Cart cleared successfully!', cart });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
