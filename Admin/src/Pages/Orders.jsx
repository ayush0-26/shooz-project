import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper, 
  Select, 
  MenuItem, 
  CircularProgress, 
  Alert, 
  TextField, 
  Button, 
  Stack, 
  Divider, 
  Chip 
} from '@mui/material';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchAllOrders = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/orders/admin/all');
      const data = await res.json();
      
      if (res.ok) {
        setOrders(data);
      } else {
        throw new Error(data.message || 'Failed to fetch orders');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Error connecting to the server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/admin/status/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();

      if (res.ok) {
        alert('Order status updated successfully!');
        // Update local state
        setOrders(prev => prev.map(order => 
          order._id === orderId ? { ...order, status: newStatus } : order
        ));
      } else {
        alert(`Failed to update status: ${data.message}`);
      }
    } catch (err) {
      console.error(err);
      alert('Error updating order status');
    }
  };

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
    return new Date(dateString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: '#fcfcfc', minHeight: '100vh' }}>
      <Typography variant="h5" fontWeight="700" mb={4}>Manage Store Orders</Typography>

      {/* Token Authentication Panel removed for direct access */}

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress color="inherit" />
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f8f9fa' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: '600' }}>Order Details</TableCell>
                <TableCell sx={{ fontWeight: '600' }}>Customer</TableCell>
                <TableCell sx={{ fontWeight: '600' }}>Items</TableCell>
                <TableCell sx={{ fontWeight: '600' }}>Total</TableCell>
                <TableCell sx={{ fontWeight: '600' }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 6, color: '#888' }}>
                    No orders found in MongoDB.
                  </TableCell>
                </TableRow>
              ) : (
                orders.map((order) => (
                  <TableRow key={order._id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                    {/* Order Meta Info */}
                    <TableCell sx={{ verticalAlign: 'top' }}>
                      <Typography variant="body2" fontWeight="700">ID: {order._id}</Typography>
                      <Typography variant="caption" color="text.secondary" display="block">
                        Placed: {formatDate(order.createdAt)}
                      </Typography>
                    </TableCell>

                    {/* Customer & Shipping */}
                    <TableCell sx={{ verticalAlign: 'top' }}>
                      <Typography variant="body2" fontWeight="600">{order.shippingDetails.name}</Typography>
                      <Typography variant="caption" color="text.secondary" display="block">
                        Email: {order.shippingDetails.email}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" display="block">
                        Phone: {order.shippingDetails.phone}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.5, fontStyle: 'italic' }}>
                        Address: {order.shippingDetails.address}
                      </Typography>
                    </TableCell>

                    {/* Order Items */}
                    <TableCell sx={{ verticalAlign: 'top' }}>
                      <Stack spacing={1}>
                        {order.items.map((item, idx) => (
                          <Box key={idx}>
                            <Typography variant="body2" sx={{ fontWeight: '500' }}>
                              • {item.name} <span style={{ color: '#666' }}>(x{item.quantity})</span>
                            </Typography>
                          </Box>
                        ))}
                      </Stack>
                    </TableCell>

                    {/* Pricing */}
                    <TableCell sx={{ verticalAlign: 'top' }}>
                      <Typography variant="subtitle2" fontWeight="800">
                        ${order.totalAmount.toFixed(2)}
                      </Typography>
                    </TableCell>

                    {/* Status & Update Status */}
                    <TableCell sx={{ verticalAlign: 'top' }}>
                      <Stack spacing={1.5} sx={{ minWidth: '130px' }}>
                        <Chip 
                          label={order.status} 
                          color={getStatusColor(order.status)} 
                          size="small" 
                          sx={{ fontWeight: 'bold', alignSelf: 'flex-start' }}
                        />
                        <Select
                          value={order.status}
                          size="small"
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          sx={{ height: '32px', fontSize: '0.85rem' }}
                        >
                          <MenuItem value="Pending">Pending</MenuItem>
                          <MenuItem value="Processing">Processing</MenuItem>
                          <MenuItem value="Shipped">Shipped</MenuItem>
                          <MenuItem value="Delivered">Delivered</MenuItem>
                          <MenuItem value="Cancelled">Cancelled</MenuItem>
                        </Select>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default Orders;
