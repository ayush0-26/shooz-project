import React from 'react';
import { Drawer, Box, Typography, IconButton, Button, Stack, Divider } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import ConfirmationNumberOutlinedIcon from '@mui/icons-material/ConfirmationNumberOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import { useCart } from '../Context/CartContext';

const CartDrawer = () => {
  const { cartItems, isCartOpen, setIsCartOpen, addToCart, updateQuantity, removeFromCart } = useCart();

  // Price Calculation Logic
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingLimit = 500.00;
  const shippingLeft = Math.max(0, freeShippingLimit - subtotal);
  const progressPercent = Math.min(100, (subtotal / freeShippingLimit) * 100);


  return (
    <Drawer
      anchor="right"
      open={isCartOpen}
      onClose={() => setIsCartOpen(false)}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: '420px' },
          p: 3,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }
      }}
    >
      {/* Upper Area of Drawer */}
      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, overflow: 'hidden' }}>
        
        {/* Drawer Header Area */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" fontWeight="700" color="#111">
            Cart ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})
          </Typography>
          <IconButton onClick={() => setIsCartOpen(false)} size="small">
            <CloseIcon sx={{ color: '#111', fontSize: '1.4rem' }} />
          </IconButton>
        </Box>
        
        <Divider />

        {/* Free Shipping Progress Indicator */}
        <Box sx={{ my: 2.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <Inventory2OutlinedIcon sx={{ color: '#333', fontSize: '1.2rem' }} />
            <Typography variant="body2" color="#333" fontWeight="500">
              {shippingLeft > 0 
                ? `Spend $${shippingLeft.toFixed(2)} for Free Shipping` 
                : '🎉 You are eligible for Free Shipping!'}
            </Typography>
          </Box>
          <Box sx={{ width: '100%', height: '4px', bgcolor: '#e0e0e0', borderRadius: '2px', overflow: 'hidden' }}>
            <Box sx={{ width: `${progressPercent}%`, height: '100%', bgcolor: '#4f4f4f', transition: 'width 0.3s ease-in-out' }} />
          </Box>
        </Box>

        <Divider />

        {/* Render Cart Items */}
        <Box sx={{ flexGrow: 1, overflowY: 'auto', pr: 1, my: 2 }}>
          {cartItems.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 8, color: '#aaa' }}>
              <Typography variant="body1" fontWeight="500">No products in the cart.</Typography>
            </Box>
          ) : (
            <Stack spacing={3}>
              {cartItems.map((item) => (
                <Box key={item._id} sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                  {/* Item Image Container */}
                  <Box sx={{ width: '80px', height: '80px', bgcolor: '#f9f9f9', display: 'flex', justifyContent: 'center', alignItems: 'center', p: 1, border: '1px solid #f0f0f0' }}>
                    <img src={item.image} alt={item.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                  </Box>
                  
                  {/* Item Details */}
                  <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    <Typography variant="body2" fontWeight="600" color="#111" sx={{ lineHeight: 1.3 }}>
                      {item.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" fontWeight="500">
                      ${item.price.toFixed(2)} x {item.quantity}
                    </Typography>

                    {/* Quantity Selector and Remove */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1.5 }}>
                      {/* Quantity Toggle Box */}
                      <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #dcdcdc', height: '30px' }}>
                        <IconButton 
                          size="small" 
                          onClick={() => updateQuantity(item._id, -1)} 
                          sx={{ borderRadius: 0, p: 0.5 }}
                        >
                          <RemoveIcon fontSize="small" sx={{ fontSize: '0.9rem' }} />
                        </IconButton>
                        <Typography variant="body2" sx={{ px: 1.5, fontWeight: '500', color: '#111' }}>
                          {item.quantity}
                        </Typography>
                        <IconButton 
                          size="small" 
                          onClick={() => updateQuantity(item._id, 1)} 
                          sx={{ borderRadius: 0, p: 0.5 }}
                        >
                          <AddIcon fontSize="small" sx={{ fontSize: '0.9rem' }} />
                        </IconButton>
                      </Box>
                      
                      {/* Remove Button */}
                      <Typography 
                        onClick={() => removeFromCart(item._id)} 
                        sx={{ 
                          fontSize: '0.8rem', 
                          color: '#999', 
                          textDecoration: 'underline', 
                          cursor: 'pointer',
                          fontWeight: '500',
                          '&:hover': { color: '#111' }
                        }}
                      >
                        Remove
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              ))}
            </Stack>
          )}

         
         
        </Box>
      </Box>

      {/* Footer Area of Drawer */}
      <Box sx={{ pt: 2, borderTop: '1px solid #e0e0e0', mt: 'auto' }}>
   
        <Box sx={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e0e0e0', pb: 2, mb: 2 }}>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer', '&:hover': { opacity: 0.7 } }}>
            <CalendarTodayOutlinedIcon sx={{ fontSize: '1rem', color: '#555' }} />
            <Typography variant="caption" fontWeight="600" color="#555">Order Note</Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer', '&:hover': { opacity: 0.7 } }}>
            <ConfirmationNumberOutlinedIcon sx={{ fontSize: '1rem', color: '#555' }} />
            <Typography variant="caption" fontWeight="600" color="#555">Coupon</Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer', '&:hover': { opacity: 0.7 } }}>
            <LocalShippingOutlinedIcon sx={{ fontSize: '1rem', color: '#555' }} />
            <Typography variant="caption" fontWeight="600" color="#555">Shipping</Typography>
          </Box>

        </Box>

        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>

            <Typography variant="body1" fontWeight="700" color="#111">Total:</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.2 }}>
              Taxes and shipping calculated at checkout
            </Typography>
          </Box>

          <Typography variant="h6" fontWeight="700" color="#111">
            ${subtotal.toFixed(2)}
          </Typography>
        </Box>

      
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
          
          <Button
            variant="contained"
            sx={{
              bgcolor: '#A53F4F',
              color: '#fff',
              px: 5,
              py: 1.5,
              borderRadius: 0,
              fontWeight: '700',
              fontSize: '0.85rem',
              letterSpacing: '1px',
              boxShadow: 'none',
              '&:hover': { bgcolor: '#8e3441', boxShadow: 'none' }
            }}
          >
            CHECK OUT
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
};

export default CartDrawer;