import React from 'react';
import { Box, Card, CardMedia, CardContent, Typography } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite'; // 🔥 Filled Heart Icon
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'; // Blank Heart Icon
import VisibilityIcon from '@mui/icons-material/Visibility';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import { useNavigate } from 'react-router-dom';

import { useCart } from '../Context/CartContext';
import { useWishlist } from '../Context/Wishlist';

const ProductCard = ({ product, gridCols }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  // ⚡ Wishlist hooks activate kiye
  const { toggleWishlist, isInWishlist } = useWishlist(); 

  const isFavorite = isInWishlist(product._id); // Check status for this product

  const handleAddToCart = () => {
    if (!localStorage.getItem('token')) {
      alert("Please login first to add products to your cart!");
      navigate('/login');
      return;
    }
    addToCart(product);
  };

  const handleToggleWishlist = () => {
    if (!localStorage.getItem('token')) {
      alert("Please login first to add products to your wishlist!");
      navigate('/login');
      return;
    }
    toggleWishlist(product);
  };

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 0,
        bgcolor: 'transparent',
        position: 'relative',
        overflow: 'visible',
        mb: '45px',
        '&:hover .hover-action-row': {
          opacity: 1,
          visibility: 'visible',
          transform: 'translateY(0)'
        }
      }}
    >
      <Box sx={{ bgcolor: '#f9f9f9', p: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', height: gridCols === 2 ? '420px' : '240px', transition: 'height 0.3s ease-in-out' }}>
        <CardMedia
          component="img"
          image={product.image}
          alt={product.name}
          sx={{ objectFit: 'contain', maxHeight: '100%', maxWidth: '100%' }}
        />
      </Box>

      <CardContent sx={{ px: 0, pt: 2, pb: 1, position: 'relative' }}>
        <Typography variant="body2" color="#888" sx={{ fontSize: '0.85rem', mb: 0.5 }}>
          {product.brand}
        </Typography>
        <Typography variant="body1" fontWeight="500" sx={{ fontSize: '0.98rem', color: '#111', lineHeight: 1.3, mb: 1, minHeight: '40px' }}>
          {product.name}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Typography variant="body1" fontWeight="700" color="#333">${product.price}.00</Typography>
          <Typography variant="body2" color="#aaa" sx={{ textDecoration: 'line-through', fontSize: '0.85rem' }}>$32.00</Typography>
        </Box>

        <Box
          className="hover-action-row"
          sx={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #f0f0f0', pt: 1.5, pb: 1, bgcolor: '#fff',
            position: 'absolute', top: '100%', left: 0, right: 0, opacity: 0, visibility: 'hidden', transform: 'translateY(-10px)',
            transition: 'opacity 0.3s ease, transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), visibility 0.3s', zIndex: 5
          }}
        >
          <Typography 
            onClick={handleAddToCart}
            sx={{ fontSize: '0.78rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 0.5, '&:hover': { color: '#888' } }}
          >
            <ShoppingCartIcon sx={{ fontSize: '0.95rem' }} /> Add to cart
          </Typography>

          <Box sx={{ display: 'flex', gap: 1.2, color: '#666' }}>
            <VisibilityIcon sx={{ fontSize: '1rem', cursor: 'pointer', '&:hover': { color: '#000' } }} />
            
            {isFavorite ? (
              <FavoriteIcon 
                onClick={handleToggleWishlist} 
                sx={{ fontSize: '1rem', cursor: 'pointer', color: '#ff1744', '&:hover': { color: '#d50000' } }} 
              />
            ) : (
              <FavoriteBorderIcon 
                onClick={handleToggleWishlist} 
                sx={{ fontSize: '1rem', cursor: 'pointer', '&:hover': { color: '#000' } }} 
              />
            )}

            <CompareArrowsIcon sx={{ fontSize: '1rem', cursor: 'pointer', '&:hover': { color: '#000' } }} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;