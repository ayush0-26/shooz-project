import React, { useState, useEffect } from 'react';
import { 
  Button, 
  CircularProgress, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  TextField, 
  Typography, 
  Box 
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../Context/CartContext';

const CheckoutButton = ({ totalAmount, cartItems = [], onSuccess }) => {
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  
  // Shipping details form state
  const [shippingDetails, setShippingDetails] = useState({
    name: '',
    email: '',
    address: '',
    phone: ''
  });
  
  const [formErrors, setFormErrors] = useState({});

  // Prefill user details if logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const userObj = JSON.parse(savedUser);
        setShippingDetails(prev => ({
          ...prev,
          name: userObj.name || '',
          email: userObj.email || ''
        }));
      } catch (err) {
        console.error("Error parsing user info from local storage:", err);
      }
    }
  }, [dialogOpen]);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleCheckoutClick = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert("Please login first to check out!");
      navigate('/login');
      return;
    }
    setDialogOpen(true);
  };

  const handleInputChange = (e) => {
    setShippingDetails({
      ...shippingDetails,
      [e.target.name]: e.target.value
    });
    // Clear errors as user types
    if (formErrors[e.target.name]) {
      setFormErrors({
        ...formErrors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!shippingDetails.name.trim()) errors.name = 'Name is required';
    if (!shippingDetails.email.trim()) errors.email = 'Email is required';
    if (!shippingDetails.address.trim()) errors.address = 'Address is required';
    if (!shippingDetails.phone.trim()) errors.phone = 'Phone number is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleProceedToPayment = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setDialogOpen(false);
    setPaymentLoading(true);

    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      setPaymentLoading(false);
      alert("Razorpay SDK failed to load!");
      return;
    }

    try {
      // 1. Create payment order in backend
      const response = await fetch('http://localhost:5000/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ totalAmount: totalAmount })
      });
      const data = await response.json();

      if (!data.success) {
        setPaymentLoading(false);
        alert("Order ID creation failed!");
        return;
      }

      // 2. Configure Razorpay checkout options
      const options = {
        key: "rzp_test_T2Z93zRJDy6JbK", 
        amount: totalAmount * 100,      
        currency: "USD",                 
        name: "SHOOZ Store",
        description: "Premium Footwear Secure Checkout",
        order_id: data.orderId,
        handler: async function (paymentResponse) {
          try {
            // 3. Verify payment in backend
            const verifyRes = await fetch("http://localhost:5000/api/payment/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: paymentResponse.razorpay_order_id,
                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                razorpay_signature: paymentResponse.razorpay_signature
              })
            });

            const verifyData = await verifyRes.json();

            if (verifyData.success) {
              // 4. Call order creation API to save to DB
              const token = localStorage.getItem('token');
              const orderItems = cartItems.map(item => ({
                product: item._id,
                name: item.name,
                price: item.price,
                quantity: item.quantity
              }));

              const orderRes = await fetch("http://localhost:5000/api/orders/create", {
                method: "POST",
                headers: { 
                  "Content-Type": "application/json",
                  "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                  shippingDetails,
                  items: orderItems,
                  totalAmount,
                  paymentId: paymentResponse.razorpay_payment_id,
                  orderId: paymentResponse.razorpay_order_id
                })
              });

              const orderData = await orderRes.json();

              if (orderRes.ok) {
                alert("🎉 Order placed successfully!");
                clearCart(); // Clear cart in frontend context
                if (onSuccess) onSuccess(); // Trigger drawer close
                navigate('/orders'); // Redirect to user's orders list
              } else {
                alert(`Order creation failed: ${orderData.message}`);
                if (orderRes.status === 401) {
                  localStorage.removeItem('token');
                  localStorage.removeItem('user');
                  navigate('/login');
                }
              }
            } else {
              alert("❌ Payment verification failed. Please try again.");
            }
          } catch (err) {
            console.error("Order completion failed:", err);
            alert("An error occurred during order confirmation. Please contact support.");
          }
        },
        prefill: {
          name: shippingDetails.name,
          email: shippingDetails.email,
          contact: shippingDetails.phone
        },
        theme: { color: "#4576d0" } 
      };

      const rzpWindow = new window.Razorpay(options);
      rzpWindow.open();

    } catch (error) {
      console.error("Payment error:", error.message);
      alert("Failed to initiate payment. Please try again.");
    } finally {
      setPaymentLoading(false);
    }
  };

  return (
    <>
      <Button
        variant="contained"
        disabled={paymentLoading || totalAmount === 0}
        onClick={handleCheckoutClick}
        sx={{
          bgcolor: '#4576d0',
          color: '#fff',
          px: 5,
          py: 1.5,
          borderRadius: 0,
          fontWeight: '700',
          fontSize: '0.85rem',
          letterSpacing: '1px',
          boxShadow: 'none',
          '&:hover': { bgcolor: '#355ca3', boxShadow: 'none' }
        }}
      >
        {paymentLoading ? <CircularProgress size={20} color="inherit" /> : 'CHECK OUT'}
      </Button>

      {/* Shipping Details Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle sx={{ fontWeight: 'bold', pb: 1 }}>Shipping Details</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" mb={3}>
            Please fill in your delivery details to complete your order.
          </Typography>
          <Box component="form" noValidate onSubmit={handleProceedToPayment} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Recipient Name"
              name="name"
              value={shippingDetails.name}
              onChange={handleInputChange}
              fullWidth
              required
              error={!!formErrors.name}
              helperText={formErrors.name}
              variant="outlined"
              size="small"
            />
            <TextField
              label="Email Address"
              name="email"
              type="email"
              value={shippingDetails.email}
              onChange={handleInputChange}
              fullWidth
              required
              error={!!formErrors.email}
              helperText={formErrors.email}
              variant="outlined"
              size="small"
            />
            <TextField
              label="Shipping Address"
              name="address"
              value={shippingDetails.address}
              onChange={handleInputChange}
              fullWidth
              required
              multiline
              rows={3}
              error={!!formErrors.address}
              helperText={formErrors.address}
              variant="outlined"
              size="small"
            />
            <TextField
              label="Phone Number"
              name="phone"
              value={shippingDetails.phone}
              onChange={handleInputChange}
              fullWidth
              required
              error={!!formErrors.phone}
              helperText={formErrors.phone}
              variant="outlined"
              size="small"
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDialogOpen(false)} color="inherit">
            Cancel
          </Button>
          <Button onClick={handleProceedToPayment} variant="contained" sx={{ bgcolor: '#4576d0', '&:hover': { bgcolor: '#355ca3' } }}>
            Proceed to Payment
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default CheckoutButton;