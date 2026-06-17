import express from 'express';
import Razorpay from 'razorpay';
import dotenv from 'dotenv';
import crypto from 'crypto'; 

dotenv.config(); 
const router = express.Router();

const razorpayInstance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});


router.post('/create-order', async (req, res) => {
    try {
        const { totalAmount } = req.body;
        const options = {
            amount: Math.round(totalAmount * 100), 
            currency: 'USD', 
            receipt: `receipt_${Date.now()}`
        };
        const order = await razorpayInstance.orders.create(options);
        res.status(200).json({ success: true, orderId: order.id });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});


router.post('/verify-payment', async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

       
        const sign = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSign = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(sign.toString())
            .digest("hex");

        
        if (razorpay_signature === expectedSign) {
            return res.status(200).json({ success: true, message: "Payment verified successfully 🎉" });
        } else {
            return res.status(400).json({ success: false, message: "Invalid signature, Fraud detected!" });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

export default router;