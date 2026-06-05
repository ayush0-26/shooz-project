import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Tabs,
  Tab,
  IconButton,
  Badge,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import logo from '../../assets/logo.webp'; // SHOOZ logo

const Header = () => {
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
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
              <Typography
                variant="caption"
                onClick={() => {
                  localStorage.removeItem('token');
                  localStorage.removeItem('user');
                  navigate('/login');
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


        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          textColor="primary"
          indicatorColor="primary"
          sx={{
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '1rem',
              minWidth: 'auto',
              mx: 1.5,
              color: '#111',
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

        {/*  Icons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton color="inherit" size="small">
            <SearchIcon sx={{ color: '#222' }} />
          </IconButton>

          <IconButton color="inherit" size="small" onClick={() => navigate('/login')}>
            <PersonIcon sx={{ color: '#222' }} />
          </IconButton>

          <IconButton color="inherit" size="small">
            <Badge badgeContent={0} color="error">
              <FavoriteBorderIcon sx={{ color: '#222' }} />
            </Badge>
          </IconButton>

          <IconButton color="inherit" size="small">
            <Badge badgeContent={0} color="primary" sx={{ '& .MuiBadge-badge': { bgcolor: '#222', color: '#fff' } }}>
              <ShoppingBagOutlinedIcon sx={{ color: '#222' }} />
            </Badge>
          </IconButton>
        </Box>

      </Toolbar>
    </AppBar>
  );
};

export default Header;