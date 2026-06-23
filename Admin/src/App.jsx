import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Divider } from '@mui/material';
import InventoryIcon from '@mui/icons-material/Inventory';
import CategoryIcon from '@mui/icons-material/Category';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

import ProductManager from './pages/ProductManager';
import Categories from './pages/Categories';
import Orders from './pages/Orders';

const drawerWidth = 240;

const App = () => {
  return (
    <Router>
      <Box sx={{ display: 'flex' }}>
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box', bgcolor: '#111', color: '#fff' },
          }}
        >
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="h6" fontWeight="bold" letterSpacing={1}>SHOOZ ADMIN</Typography>
            <Typography variant="caption" sx={{ color: '#888' }}>Control Panel</Typography>
          </Box>
          <Divider sx={{ bgcolor: '#333' }} />

          <List sx={{ px: 1, mt: 2 }}>
            <ListItem disablePadding>
              <ListItemButton component={Link} to="/admin/products" sx={{ borderRadius: 2, mb: 1, '&:hover': { bgcolor: '#222' } }}>
                <ListItemIcon sx={{ color: '#fff' }}><InventoryIcon /></ListItemIcon>
                <ListItemText primary="Products" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton component={Link} to="/admin/categories" sx={{ borderRadius: 2, mb: 1, '&:hover': { bgcolor: '#222' } }}>
                <ListItemIcon sx={{ color: '#fff' }}><CategoryIcon /></ListItemIcon>
                <ListItemText primary="Categories" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton component={Link} to="/admin/orders" sx={{ borderRadius: 2, '&:hover': { bgcolor: '#222' } }}>
                <ListItemIcon sx={{ color: '#fff' }}><ShoppingCartIcon /></ListItemIcon>
                <ListItemText primary="Orders" />
              </ListItemButton>
            </ListItem>
          </List>
        </Drawer>

        <Box component="main" sx={{ flexGrow: 1, bgcolor: '#fcfcfc', minHeight: '100vh', width: `calc(100% - ${drawerWidth}px)` }}>
          <Routes>
            <Route path="/admin" element={<Navigate to="/admin/products" replace />} />
            <Route path="/admin/products" element={<ProductManager />} />
            <Route path="/admin/categories" element={<Categories />} />
            <Route path="/admin/orders" element={<Orders />} />
            <Route path="*" element={<Navigate to="/admin/products" replace />} />
          </Routes>
        </Box>
      </Box>
    </Router>
  );
};

export default App;