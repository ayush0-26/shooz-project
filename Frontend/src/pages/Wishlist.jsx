import React from 'react';
import { Box, Typography, Grid, Link, Container, Divider, IconButton } from '@mui/material';
import { useWishlist } from '../Context/Wishlist';
import { useNavigate } from 'react-router-dom';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const Wishlist = () => {
  const { wishlistItems, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Breadcrumbs Navigation Area */}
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
          Wishlist
        </Typography>
      </Box>

      {/* Main Page Title Header */}
      <Typography 
        variant="h3" 
        fontWeight="800" 
        align="center" 
        sx={{ mb: 6, fontSize: { xs: '2rem', md: '2.5rem' }, color: '#111', letterSpacing: '0.5px' }}
      >
        Wishlist
      </Typography>

      {/* Wishlist Items List Section */}
      {wishlistItems.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
            Your wishlist is empty.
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
            RETURN TO SHOP
          </Link>
        </Box>
      ) : (
        <Grid container spacing={4}>
          {wishlistItems.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item._id} sx={{ display: 'flex' }}>
              <Box 
                sx={{ 
                  display: 'flex', 
                  gap: 2.5, 
                  alignItems: 'center',
                  p: 2,
                  width: '100%',
                  height: '136px',
                  boxSizing: 'border-box',
                  bgcolor: '#fff',
                  border: '1px solid #f0f0f0',
                  '&:hover': { boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }
                }}
              >
                {/* Product Image Box */}
                <Box 
                  sx={{ 
                    width: '100px', 
                    height: '100px', 
                    bgcolor: '#f9f9f9', 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    p: 1,
                    border: '1px solid #f5f5f5',
                    flexShrink: 0
                  }}
                >
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} 
                  />
                </Box>

                {/* Product Info details */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, overflow: 'hidden', flexGrow: 1 }}>
                  <Typography 
                    variant="subtitle1" 
                    fontWeight="700" 
                    color="#111" 
                    sx={{ 
                      lineHeight: 1.2, 
                      fontSize: '0.95rem',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      minHeight: '2.4em'
                    }}
                  >
                    {item.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" fontWeight="600" sx={{ fontSize: '0.9rem' }}>
                    ${item.price.toFixed(2)}
                  </Typography>
                  <Link 
                    onClick={() => toggleWishlist(item)} 
                    sx={{ 
                      color: '#888', 
                      fontSize: '0.8rem', 
                      textDecoration: 'underline', 
                      cursor: 'pointer',
                      fontWeight: '500',
                      alignSelf: 'flex-start',
                      mt: 0.5,
                      '&:hover': { color: '#000' }
                    }}
                  >
                    Remove
                  </Link>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default Wishlist;
