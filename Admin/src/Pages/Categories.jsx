import React, { useState, useEffect } from 'react'; // 👈 Added useEffect
import { Box, Typography, Grid, Card, CardMedia, CardContent, Tabs, Tab, Paper, Button } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

import img1 from '../assets/col-2.webp'
import img2 from '../assets/col-3.webp'
import img3 from '../assets/col-4.webp'
import img4 from '../assets/col-5.webp'
import img5 from '../assets/col-6.webp'

const categoriesData = [
  { id: 0, name: 'Athletic Footwear', banner: img1 },
  { id: 1, name: 'Boots for Every Occasion', banner: img2 },
  { id: 2, name: 'Luxury Leather Shoes', banner: img3 },
  { id: 3, name: 'Sandals & Slides', banner: img4 },
  { id: 4, name: "Sneakerhead's Haven", banner: img5 },
];

const FrontendCategories = () => {
  const [products, setProducts] = useState([]); // 👈 Database data container
  const [activeTab, setActiveTab] = useState(0);

  // 📥 Fetch live data directly from the MongoDB via Backend Engine
  const fetchLiveStoreProducts = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/products/all');
      const data = await res.json();
      if (res.ok) setProducts(data);
    } catch (err) {
      console.error("Error loading frontend matrix:", err.message);
    }
  };

  useEffect(() => {
    fetchLiveStoreProducts();
  }, []);

  const currentCategoryName = categoriesData[activeTab].name;

  // Filters live cloud database objects on the fly
  const filteredProducts = products.filter(product => product.category === currentCategoryName);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#fff' }}>
      
      {/* 1. DYNAMIC HERO BANNER SECTION */}
      <Paper 
        elevation={0}
        sx={{ 
          position: 'relative', 
          height: '280px', 
          borderRadius: 0, 
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${categoriesData[activeTab].banner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          transition: 'background-image 0.4s ease-in-out'
        }}
      >
        <Typography variant="h3" fontWeight="800" letterSpacing={1} textAlign="center">
          {currentCategoryName}
        </Typography>
      </Paper>

      <Box sx={{ maxWidth: '1400px', margin: '0 auto', p: { xs: 2, md: 4 } }}>
        
        {/* 2. HORIZONTAL SCROLLABLE SUB-HEADER TABS */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 5, display: 'flex', justifyContent: 'center' }}>
          <Tabs 
            value={activeTab} 
            onChange={(e, newValue) => setActiveTab(newValue)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, fontSize: '1rem', color: '#666', mx: 1 },
              '& .Mui-selected': { color: '#000', fontWeight: '800' },
              '& .MuiTabs-indicator': { backgroundColor: '#000', height: '3px' }
            }}
          >
            {categoriesData.map((cat) => {
              const totalCount = products.filter(p => p.category === cat.name).length;
              return (
                <Tab key={cat.id} label={`${cat.name} (${totalCount})`} />
              );
            })}
          </Tabs>
        </Box>

        {/* 3. PRODUCTS IMAGE GRID VIEW */}
        {filteredProducts.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">No products available in this category yet.</Typography>
          </Box>
        ) : (
          <Grid container spacing={4}>
            {filteredProducts.map((product) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={product._id}>
                <Card elevation={0} 
                sx={{ borderRadius: 2,
                 overflow: 'hidden', 
                 bgcolor: '#f9f9f9', 
                 transition: 'transform 0.2s ease', '&:hover': { transform: 'translateY(-5px)' } 
                 }}>

                  <CardMedia component="img" height="260" image={product.image} alt={product.name} sx={{ objectFit: 'cover' }} />
                  <CardContent sx={{ p: 2, bgcolor: '#fff' }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, textTransform: 'uppercase' }}>{product.brand}</Typography>
                    <Typography variant="h6" fontWeight="700" sx={{ fontSize: '1.05rem', mt: 0.5, mb: 1, color: '#222', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1.5 }}>
                      <Typography variant="h6" fontWeight="800" color="#000">${product.price}.00</Typography>
                      <Button variant="outlined" size="small" startIcon={<ShoppingCartIcon sx={{ fontSize: '1rem !important' }} />} sx={{ textTransform: 'none', borderColor: '#222', color: '#222', fontWeight: 'bold', '&:hover': { bgcolor: '#222', color: '#fff', borderColor: '#222' } }}>
                        Add To Cart
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

      </Box>
    </Box>
  );
};

export default FrontendCategories;