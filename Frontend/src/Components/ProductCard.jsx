import React from 'react';
import { Box, Card, CardMedia, CardContent, Typography } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';

const ProductCard = ({ product, gridCols }) => {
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
      {/* Sale Badge */}
      <Box sx={{ position: 'absolute', top: 10, left: 10, bgcolor: '#7ac1bc', color: '#fff', fontSize: '0.68rem', px: 1, py: 0.3, zIndex: 2 }}>
        -21%
      </Box>

      {/* Image Container */}
      <Box sx={{ bgcolor: '#f9f9f9', p: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', height: gridCols === 2 ? '420px' : '240px', transition: 'height 0.3s ease-in-out' }}>
        <CardMedia 
          component="img"
          image={product.image}
          alt={product.name}
          sx={{ objectFit: 'contain', maxHeight: '100%', maxWidth: '100%' }}
        />
      </Box>

      {/* Details Context */}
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

        {/* Hover Action Panel (Uniform for 2, 3, 4 cols) */}
        <Box 
          className="hover-action-row"
          sx={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #f0f0f0', pt: 1.5, pb: 1, bgcolor: '#fff',
            position: 'absolute', top: '100%', left: 0, right: 0, opacity: 0, visibility: 'hidden', transform: 'translateY(-10px)',
            transition: 'opacity 0.3s ease, transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), visibility 0.3s', zIndex: 5
          }}
        >
          <Typography sx={{ fontSize: '0.78rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 0.5, '&:hover': { color: '#888' } }}>
            <ShoppingCartIcon sx={{ fontSize: '0.95rem' }} /> Add to cart
          </Typography>

          <Box sx={{ display: 'flex', gap: 1.2, color: '#666' }}>
            <VisibilityIcon sx={{ fontSize: '1rem', cursor: 'pointer', '&:hover': { color: '#000' } }} />
            <FavoriteBorderIcon sx={{ fontSize: '1rem', cursor: 'pointer', '&:hover': { color: '#000' } }} />
            <CompareArrowsIcon sx={{ fontSize: '1rem', cursor: 'pointer', '&:hover': { color: '#000' } }} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;