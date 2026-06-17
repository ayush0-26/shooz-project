import React, { useState } from 'react';
import { Button, CircularProgress } from '@mui/material';

const CheckoutButton = ({ totalAmount, onSuccess }) => {
  const [paymentLoading, setPaymentLoading] = useState(false);

  
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

 
  const handlePayment = async () => {
    setPaymentLoading(true);

    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      setPaymentLoading(false);
      alert("Razorpay SDK failed to load!");
      return;
    }

    try {
     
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

      
      const options = {
        key: "rzp_test_T2Z93zRJDy6JbK", 
        amount: totalAmount * 100,      
        currency: "USD",                 
        name: "SHOOZ Store",
        description: "Premium Footwear Secure Checkout",
        order_id: data.orderId,
        
        handler: async function (paymentResponse) {
          try {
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
              alert("🎉 Payment Successful and Verified! Order Placed.");
              if (onSuccess) onSuccess(); 
            } else {
              alert("❌ Payment fraud or validation token failed!");
            }
          } catch (err) {
            console.error("Verification endpoint down:", err);
            alert("Verification layer code down!");
          }
        },
       
        prefill: {
          name: "" 
        },
        theme: { color: "#4576d0" } 
      };

      const rzpWindow = new window.Razorpay(options);
      rzpWindow.open();

    } catch (error) {
      console.error("Payment error:", error.message);
    } finally {
      setPaymentLoading(false);
    }
  };

  return (
    <Button
      variant="contained"
      disabled={paymentLoading || totalAmount === 0}
      onClick={handlePayment}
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
  );
};

export default CheckoutButton;