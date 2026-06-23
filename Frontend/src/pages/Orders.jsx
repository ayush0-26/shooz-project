import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Container, 
  Link, 
  Paper, 
  Stack, 
  Grid, 
  Chip, 
  Divider, 
  CircularProgress,
  Alert
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const Orders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const res = await fetch('http://localhost:5000/api/orders/my-orders', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.message || 'Failed to fetch orders');
        }

        const data = await res.json();
        setOrders(data);
      } catch (err) {
        console.error(err);
        setError(err.message || 'Server error. Failed to retrieve orders.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'warning';
      case 'Processing': return 'primary';
      case 'Shipped': return 'secondary';
      case 'Delivered': return 'success';
      case 'Cancelled': return 'error';
      default: return 'default';
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4, minHeight: '80vh' }}>
    
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 4 }}>
        <Link 
          onClick={() => navigate('/')} 
          sx={{ 
            color: '#FFA500', 
            fontSize: '0.85rem', 
            cursor: 'pointer', 
            textDecoration: 'none',
            fontWeight: '500',
            '&:hover': { textDecoration: 'underline' }
          }}
        >
          Home
        </Link>
        <ArrowForwardIosIcon sx={{ fontSize: '0.65rem', color: '#999' }} />
        <Typography variant="body2" sx={{ color: '#111', fontSize: '0.85rem', fontWeight: '500' }}>
          My Orders
        </Typography>
      </Box>

     
      <Typography 
        variant="h3" 
        fontWeight="800" 
        align="center" 
        sx={{ mb: 6, fontSize: { xs: '2rem', md: '2.5rem' }, color: '#111', letterSpacing: '0.5px' }}
      >
        My Orders
      </Typography>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress color="inherit" />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>
      ) : orders.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
            You haven't placed any orders yet.
          </Typography>
          <Link 
            onClick={() => navigate('/shop')} 
            sx={{ 
              color: '#fff', 
              bgcolor: '#000', 
              px: 4, 
              py: 1.5, 
              display: 'inline-block',
              textDecoration: 'none', 
              fontWeight: '700', 
              fontSize: '0.85rem',
              letterSpacing: '1px',
              cursor: 'pointer',
              '&:hover': { bgcolor: '#222' } 
            }}
          >
            START SHOPPING
          </Link>
        </Box>
      ) : (
        <Stack spacing={4}>
          {orders.map((order) => (
            <Paper 
              key={order._id} 
              elevation={0} 
              sx={{ 
                p: 3, 
                border: '1px solid #e0e0e0', 
                borderRadius: 2,
                bgcolor: '#fff',
                '&:hover': { boxShadow: '0 4px 20px rgba(0,0,0,0.05)' },
                transition: 'box-shadow 0.2s ease-in-out'
              }}
            >
              {/* Order Header */}
              <Grid container spacing={2} sx={{ mb: 2, alignItems: 'center' }}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    ORDER ID
                  </Typography>
                  <Typography variant="body2" fontWeight="700" color="#333">
                    {order._id}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.5 }}>
                    Placed on {formatDate(order.createdAt)}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6} sx={{ textAlign: { sm: 'right' } }}>
                  <Chip 
                    label={order.status} 
                    color={getStatusColor(order.status)}
                    variant="filled"
                    sx={{ fontWeight: 'bold', minWidth: '100px' }}
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 2 }} />

              {/* Order Items & Shipping info */}
              <Grid container spacing={4}>
                {/* Items */}
                <Grid item xs={12} md={7}>
                  <Typography variant="subtitle2" fontWeight="700" color="#111" sx={{ mb: 2 }}>
                    Items Ordered ({order.items.reduce((acc, item) => acc + item.quantity, 0)})
                  </Typography>
                  <Stack spacing={2}>
                    {order.items.map((item, idx) => (
                      <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box sx={{ maxWidth: '80%' }}>
                          <Typography variant="body2" fontWeight="600" color="#222">
                            {item.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Quantity: {item.quantity}
                          </Typography>
                        </Box>
                        <Typography variant="body2" fontWeight="700" color="#222">
                          ${(item.price * item.quantity).toFixed(2)}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Grid>

                {/* Shipping & Total Info */}
                <Grid item xs={12} md={5} sx={{ borderLeft: { md: '1px solid #f0f0f0' } }}>
                  <Typography variant="subtitle2" fontWeight="700" color="#111" sx={{ mb: 2 }}>
                    Delivery Details
                  </Typography>
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" fontWeight="600" color="#333">
                      {order.shippingDetails.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                      {order.shippingDetails.address}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                      Phone: {order.shippingDetails.phone}
                    </Typography>
                  </Box>

                  <Box sx={{ bgcolor: '#f9f9f9', p: 2, borderRadius: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="body2" fontWeight="600" color="text.secondary">
                        Payment Status
                      </Typography>
                      <Typography variant="body2" fontWeight="700" color="success.main">
                        PAID
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                      <Typography variant="subtitle2" fontWeight="700" color="#111">
                        Total Amount
                      </Typography>
                      <Typography variant="subtitle1" fontWeight="800" color="#111">
                        ${order.totalAmount.toFixed(2)}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          ))}
        </Stack>
      )}
    </Container>
  );
};

export default Orders;
