import React, { useState, useEffect } from 'react';
import { Box, Grid, Tabs, Tab } from '@mui/material';

// Sub-Components Imports
import FilterSidebar from '../components/FilterSidebar';
import HeroBanner from '../components/HeroBanner';
import LayoutSwitcher from '../components/LayoutSwitcher';
import ProductCard from '../components/ProductCard';

// Local Assets Imports
import img1 from '../assets/col-2.webp';
import img2 from '../assets/col-3.webp';
import img3 from '../assets/col-4.webp';
import img4 from '../assets/col-5.webp';
import img5 from '../assets/col-6.webp';

const categoriesData = [
  { id: 0, name: 'Athletic Footwear', count: 8, banner: img1 },
  { id: 1, name: 'Boots for Every Occasion', count: 8, banner: img2 },
  { id: 2, name: 'Luxury Leather Shoes', count: 8, banner: img3 },
  { id: 3, name: 'Sandals & Slides', count: 8, banner: img4 },
  { id: 4, name: "Sneakerhead's Haven", count: 10, banner: img5 },
];

const Categories = () => {
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [gridCols, setGridCols] = useState(4); // Default 4 Columns Layout Active
  const [priceRange, setPriceRange] = useState([0, 500.00]);

  const fetchLiveProducts = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/products/all');
      const data = await res.json();
      if (res.ok) setProducts(data);
    } catch (err) {
      console.error("Error connecting with backend store server:", err.message);
    }
  };

  useEffect(() => {
    fetchLiveProducts();
  }, []);

  const currentCategoryName = categoriesData[activeTab].name;

  // Real-time Filtering Pipeline
  const filteredProducts = products.filter(product => {
    const matchesCategory = product.category === currentCategoryName;
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    return matchesCategory && matchesPrice;
  });

  // Dynamic Column Span Engine
  const getColSpan = () => {
    if (gridCols === 2) return 6;
    if (gridCols === 3) return 4;
    return 3;
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#fff' }}>

      {/* 1. HERO BANNER COMPONENT */}
      <HeroBanner
        categoryName={currentCategoryName}
        bannerImage={categoriesData[activeTab].banner}
      />

      <Box sx={{ maxWidth: '1600px', margin: '0 auto', px: { xs: 2, md: 4 } }}>

        {/* 2. CATEGORY NAVIGATION TABS */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 5, display: 'flex', justifyContent: 'center' }}>
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => setActiveTab(newValue)}
            variant="scrollable" scrollButtons="auto"
            sx={{
              '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, fontSize: '1rem', color: '#666', mx: 1 },
              '& .Mui-selected': { color: '#000', fontWeight: '800' },
              '& .MuiTabs-indicator': { backgroundColor: '#000', height: '3px' }
            }}
          >
            {categoriesData.map((cat) => {
              const totalCount = products.filter(p => p.category === cat.name).length;
              return <Tab key={cat.id} label={`${cat.name} (${totalCount})`} />;
            })}
          </Tabs>
        </Box>

      
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4, alignItems: 'flex-start' }}>

         
          <Box sx={{ width: { xs: '100%', md: '23%' }, flexShrink: 0, borderRight: { md: '1px solid #f0f0f0' }, pr: { md: 3 } }}>
            <FilterSidebar priceRange={priceRange} setPriceRange={setPriceRange} />
          </Box>

   
          <Box sx={{ flexGrow: 1, width: { xs: '100%', md: '77%' }, overflow: 'hidden' }}>

           
            <LayoutSwitcher
              gridCols={gridCols}
              setGridCols={setGridCols}
              totalProducts={filteredProducts.length}
            />

          
            <Grid container spacing={3}>
              {filteredProducts.map((product) => (
                <Grid
                  key={product._id || product.id}
                  size={{ xs: 12, sm: 6, md: getColSpan() }}
                  sx={{ transition: 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)' }}
                >
                  <ProductCard product={product} gridCols={gridCols} />
                </Grid>
              ))}
            </Grid>

          </Box>
        </Box>

      </Box>
    </Box>
  );
};

export default Categories;