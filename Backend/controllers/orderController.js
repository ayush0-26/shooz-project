import Order from '../models/Order.js';
import Cart from '../models/Cart.js';

// Create new order
export const createOrder = async (req, res) => {
    try {
        const { shippingDetails, items, totalAmount, paymentId, orderId } = req.body;

        if (!shippingDetails || !items || !Array.isArray(items) || items.length === 0 || !totalAmount) {
            return res.status(400).json({ message: 'Missing required order details' });
        }

        // Create new order document
        const newOrder = new Order({
            user: req.user._id,
            shippingDetails,
            items,
            totalAmount: Number(totalAmount),
            paymentId,
            orderId
        });

        await newOrder.save();

        // Clear user's backend cart if it exists
        const userCart = await Cart.findOne({ user: req.user._id });
        if (userCart) {
            userCart.items = [];
            await userCart.save();
        }

        res.status(201).json({ message: 'Order placed successfully!', order: newOrder });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Get logged-in user orders
export const getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Admin: Get all orders
export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find({})
            .populate('user', 'name email')
            .sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Admin: Update order status
export const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({ message: 'Invalid status value' });
        }

        const updatedOrder = await Order.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        ).populate('user', 'name email');

        if (!updatedOrder) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.status(200).json({ message: 'Order status updated successfully!', order: updatedOrder });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
