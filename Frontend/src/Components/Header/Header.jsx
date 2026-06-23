import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom'; 
import {
  AppBar,
  Toolbar,
  Box,
  Tabs,
  Tab,
  IconButton,
  Badge,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Divider,
} from '@mui/material';

import CloseIcon from '@mui/icons-material/Close';

import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import MenuIcon from '@mui/icons-material/Menu';
import logo from '../../assets/logo.webp';
import { useCart } from '../../Context/CartContext';

import { useWishlist } from '../../Context/Wishlist';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation(); 
  const [activeTab, setActiveTab] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartItems, setIsCartOpen } = useCart();

  const { wishlistItems } = useWishlist();

  useEffect(() => {
    if (location.pathname === '/') {
      setActiveTab(0); 
    } else if (location.pathname === '/shop') {
      setActiveTab(1); 
    } else {
      setActiveTab(false); 
    }
  }, [location.pathname]);

  
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    if (newValue === 0) navigate('/');
    if (newValue === 1) navigate('/shop');
  };

  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid #f0f0f0' }}>

      
      <Box
        sx={{
          bgcolor: '#f8f8f8',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          px: { xs: 2, md: 6 },
          py: 0.8
        }}
      >
        <Typography variant="caption" sx={{ color: '#555', fontWeight: 500 }}>
          One Day Delivery Available
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          {localStorage.getItem('token') ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Typography variant="caption" sx={{ color: '#555', fontWeight: 600 }}>
                Hi, {JSON.parse(localStorage.getItem('user') || '{}')?.name || 'User'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#ccc' }}>|</Typography>
              <Typography
                variant="caption"
                onClick={() => navigate('/orders')}
                sx={{ color: '#555', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
              >
                My Orders
              </Typography>
              <Typography variant="caption" sx={{ color: '#ccc' }}>|</Typography>
              <Typography
                variant="caption"
                onClick={() => {
                  localStorage.removeItem('token');
                  localStorage.removeItem('user');
                  localStorage.removeItem('wishlist');
                  window.location.href = '/login';
                }}
                sx={{ color: '#ff1744', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
              >
                Logout
              </Typography>
            </Box>
          ) : (
            <Typography
              variant="caption"
              onClick={() => navigate('/login')}
              sx={{ color: '#555', cursor: 'pointer', fontWeight: 500, '&:hover': { color: '#000' } }}
            >
              Login / Register
            </Typography>
          )}
          <Box sx={{ display: 'flex', gap: 1.5, color: '#333' }}>
            <FacebookIcon sx={{ fontSize: 16, cursor: 'pointer' }} />
            <TwitterIcon sx={{ fontSize: 16, cursor: 'pointer' }} />
            <InstagramIcon sx={{ fontSize: 16, cursor: 'pointer' }} />
          </Box>
        </Box>
      </Box>

      
      <Toolbar sx={{ px: { xs: 2, md: 6 }, py: 1, display: 'flex', justifyContent: 'space-between' }}>

        {/* logo */}
        <Box
          component="img"
          src={logo}
          alt="SHOOZ Logo"
          sx={{ height: 40, width: 'auto', objectFit: 'contain', cursor: 'pointer' }}
          onClick={() => navigate('/')}
        />
        <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={() => setMobileMenuOpen(true)}
            sx={{ display: { xs: 'inline-flex', md: 'none' }, mr: 1 }}
          >
            <MenuIcon />
          </IconButton>

        
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          textColor="primary"
          indicatorColor="primary"
          sx={{
            display: { xs: 'none', md: 'inline-flex' },
            '& .MuiTabs-indicator': { bgcolor: '#000', height: '2px' }, // Blue color hatakar simple elegant black indicator joda
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '1rem',
              minWidth: 'auto',
              mx: 1.5,
              color: '#111',
            },
            '& .Mui-selected': {
              color: '#000 !important',
              fontWeight: '700 !important'
            }
          }}
        >
         
          <Tab label="Home" icon={<KeyboardArrowDownIcon />} iconPosition='end' />
          <Tab label="Shop" icon={<KeyboardArrowDownIcon />} iconPosition='end' />
          <Tab label="Product" icon={<KeyboardArrowDownIcon />} iconPosition='end' />
          <Tab label="Blog" icon={<KeyboardArrowDownIcon />} iconPosition='end' />
          <Tab label="Pages" icon={<KeyboardArrowDownIcon />} iconPosition='end' />
          <Tab label="Buy Now" />
        </Tabs>

        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton color="inherit" size="small">
            <SearchIcon sx={{ color: '#222' }} />
          </IconButton>

          <IconButton color="inherit" size="small" onClick={() => {
            if (localStorage.getItem('token')) {
              navigate('/orders');
            } else {
              navigate('/login');
            }
          }}>
            <PersonIcon sx={{ color: '#222' }} />
          </IconButton>

          <IconButton color="inherit" size="small" onClick={() => {
            if (!localStorage.getItem('token')) {
              alert("Please login first to view your wishlist!");
              navigate('/login');
            } else {
              navigate('/wishlist');
            }
          }}>
            <Badge badgeContent={localStorage.getItem('token') ? wishlistItems.length : 0} color="secondary">
              <FavoriteBorderIcon sx={{ color: '#222' }} />
            </Badge>
          </IconButton>

          <IconButton color="inherit" size="small" onClick={() => {
            if (!localStorage.getItem('token')) {
              alert("Please login first to view your cart!");
              navigate('/login');
            } else {
              setIsCartOpen(true);
            }
          }}>
            <Badge badgeContent={localStorage.getItem('token') ? cartItems.reduce((acc, item) => acc + item.quantity, 0) : 0} color="primary" sx={{ '& .MuiBadge-badge': { bgcolor: '#222', color: '#fff' } }}>
              <ShoppingBagOutlinedIcon sx={{ color: '#222' }} />
            </Badge>
          </IconButton>
        </Box>

      </Toolbar>

      {/* Mobile Menu Navigation Drawer */}
      <Drawer
        anchor="left"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        PaperProps={{ sx: { width: '280px' } }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" fontWeight="700" color="#111">Menu</Typography>
          <IconButton onClick={() => setMobileMenuOpen(false)}>
            <CloseIcon sx={{ color: '#111' }} />
          </IconButton>
        </Box>
        <Divider />
        <List sx={{ pt: 1 }}>
          {[
            { label: 'Home', path: '/' },
            { label: 'Shop', path: '/shop' },
            { label: 'Product', path: '/' },
            { label: 'Blog', path: '/' },
            { label: 'Pages', path: '/' },
            { label: 'Buy Now', path: '/' }
          ].map((item, index) => (
            <ListItem key={index} disablePadding>
              <ListItemButton 
                onClick={() => {
                  navigate(item.path);
                  setMobileMenuOpen(false);
                }}
                sx={{ py: 1.5, px: 3 }}
              >
                <ListItemText 
                  primary={item.label} 
                  sx={{ '& .MuiTypography-root': { fontWeight: '600', color: '#111', fontSize: '0.95rem' } }} 
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
};

export default Header;