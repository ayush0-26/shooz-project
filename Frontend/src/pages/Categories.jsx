import React, { useState, useEffect } from 'react';
import { Box, Grid, Tabs, Tab, Typography } from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';

// Custom Components Imports
import FilterSidebar from '../components/FilterSidebar';
import HeroBanner from '../components/HeroBanner';
import LayoutSwitcher from '../components/LayoutSwitcher';
import ProductCard from '../components/ProductCard';
import MobileDrawer from '../components/MobileDrawer';

// Assets Imports
import img1 from '../assets/col-2.webp';
import img2 from '../assets/col-3.webp';
import img3 from '../assets/col-4.webp';
import img4 from '../assets/col-5.webp';
import img5 from '../assets/col-6.webp';

const categoriesData = [
  { id: 0, name: 'Athletic Footwear', banner: img1 },
  { id: 1, name: 'Boots for Every Occasion', banner: img2 },
  { id: 2, name: 'Luxury Leather Shoes', banner: img3 },
  { id: 3, name: 'Sandals & Slides', banner: img4 },
  { id: 4, name: "Sneakerhead's Haven", banner: img5 },
];

const Categories = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(categoriesData);
  const [activeTab, setActiveTab] = useState(0);
  const [gridCols, setGridCols] = useState(4);

  
  const [priceRange, setPriceRange] = useState([0, 25.00]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedAvailability, setSelectedAvailability] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([8]); 
  const [selectedProductTypes, setSelectedProductTypes] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [sortBy, setSortBy] = useState('Alphabetically, A-Z');

  
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerActiveSubFilter, setDrawerActiveSubFilter] = useState(null);

 
  const [draftPriceRange, setDraftPriceRange] = useState([0, 25.00]);
  const [draftBrands, setDraftBrands] = useState([]);
  const [draftAvailability, setDraftAvailability] = useState([]);
  const [draftSizes, setDraftSizes] = useState([8]);
  const [draftProductTypes, setDraftProductTypes] = useState([]);
  const [draftTags, setDraftTags] = useState([]);
  const [draftSortBy, setDraftSortBy] = useState('Alphabetically, A-Z');

  useEffect(() => {
    const fetchLiveProductsAndCategories = async () => {
      try {
        const pRes = await fetch('http://localhost:5000/api/products/all');
        const pData = await pRes.json();
        if (pRes.ok) setProducts(pData);

        const cRes = await fetch('http://localhost:5000/api/categories');
        const cData = await cRes.json();
        if (cRes.ok && cData.categories) {
          const mappedCategories = cData.categories.map((cat, idx) => {
            let banner = img1;
            if (cat.name === 'Athletic Footwear') banner = img1;
            else if (cat.name === 'Boots for Every Occasion') banner = img2;
            else if (cat.name === 'Luxury Leather Shoes') banner = img3;
            else if (cat.name === 'Sandals & Slides') banner = img4;
            else if (cat.name === "Sneakerhead's Haven") banner = img5;
            else if (cat.image) banner = cat.image;
            return {
              id: cat._id || idx,
              name: cat.name,
              banner: banner
            };
          });
          if (mappedCategories.length > 0) {
            setCategories(mappedCategories);
          }
        }
      } catch (err) {
        console.error("Error connecting with backend store server:", err.message);
      }
    };
    fetchLiveProductsAndCategories();
  }, []);

  const currentCategoryName = categories[activeTab]?.name || "";

  const handleOpenDrawer = () => {
    setDraftPriceRange(priceRange);
    setDraftBrands(selectedBrands);
    setDraftAvailability(selectedAvailability);
    setDraftSizes(selectedSizes);
    setDraftProductTypes(selectedProductTypes);
    setDraftTags(selectedTags);
    setDraftSortBy(sortBy);
    setDrawerActiveSubFilter(null);
    setDrawerOpen(true);
  };

  const handleApplyFilters = () => {
    setPriceRange(draftPriceRange);
    setSelectedBrands(draftBrands);
    setSelectedAvailability(draftAvailability);
    setSelectedSizes(draftSizes);
    setSelectedProductTypes(draftProductTypes);
    setSelectedTags(draftTags);
    setSortBy(draftSortBy);
    setDrawerOpen(false);
  };

  const handleClearAllDrafts = () => {
    setDraftPriceRange([0, 25.00]);
    setDraftBrands([]);
    setDraftAvailability([]);
    setDraftSizes([]);
    setDraftProductTypes([]);
    setDraftTags([]);
    setDraftSortBy('Alphabetically, A-Z');
  };

  const handleClearSubFilter = (type) => {
    if (type === 'price') setDraftPriceRange([0, 25.00]);
    if (type === 'brand') setDraftBrands([]);
    if (type === 'availability') setDraftAvailability([]);
    if (type === 'size') setDraftSizes([]);
    if (type === 'product_type') setDraftProductTypes([]);
    if (type === 'more_filters') setDraftTags([]);
  };

  // Raw API products formatting utility mapping engine
  const enrichedProducts = products.map(product => {
    const sizes = (product.name.length % 2 === 0) ? [6, 8] : [7, 8];
    const availability = (Math.floor(product.price) % 2 === 0) ? "In stock" : "Out of stock";
    const productType = product.name.toLowerCase().includes("running") ? "Running Shoes" : "Sneakers";
    const tags = ["Comfort", "Casual"];
    return { ...product, sizes, availability, productType, tags };
  });

  const filteredProducts = enrichedProducts.filter(product => {
    return product.category === currentCategoryName &&
      product.price >= priceRange[0] && product.price <= priceRange[1] &&
      (selectedBrands.length === 0 || selectedBrands.includes(product.brand)) &&
      (selectedAvailability.length === 0 || selectedAvailability.includes(product.availability)) &&
      (selectedSizes.length === 0 || product.sizes.some(s => selectedSizes.includes(s))) &&
      (selectedProductTypes.length === 0 || selectedProductTypes.includes(product.productType)) &&
      (selectedTags.length === 0 || product.tags.some(t => selectedTags.includes(t)));
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'Alphabetically, A-Z') return a.name.localeCompare(b.name);
    if (sortBy === 'Alphabetically, Z-A') return b.name.localeCompare(a.name);
    if (sortBy === 'Price, low to high') return a.price - b.price;
    if (sortBy === 'Price, high to low') return b.price - a.price;
    return 0;
  });

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#fff' }}>
      <HeroBanner categoryName={currentCategoryName} bannerImage={categories[activeTab]?.banner || img1} />

      <Box sx={{ maxWidth: '1600px', margin: '0 auto', px: { xs: 2, md: 4 } }}>
        
        {/* Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 5, display: 'flex', justifyContent: 'center' }}>
          <Tabs value={activeTab} onChange={(e, val) => setActiveTab(val)} variant="scrollable" scrollButtons="auto">
            {categories.map((cat) => <Tab key={cat.id} label={cat.name} />)}
          </Tabs>
        </Box>

        {/* Mobile Toggle Trigger Row bar panel layout */}
        <Box sx={{ display: { xs: 'flex', md: 'none' }, justifyContent: 'space-between', alignItems: 'center', py: 1.5, px: 1, borderTop: '1px solid #f0f0f0', borderBottom: '1px solid #f0f0f0', mb: 3 }}>
          <Box onClick={handleOpenDrawer} sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }}>
            <TuneIcon sx={{ fontSize: '1.2rem' }} />
            <Typography variant="body1" fontWeight="600" sx={{ fontSize: '0.95rem' }}>Filter and sort</Typography>
          </Box>
          <Typography variant="body2" color="#666" fontWeight="600">{sortedProducts.length} Products</Typography>
        </Box>

        {/* Content Box Core Layout Wrapper */}
        <Box sx={{ display: 'flex', gap: 4, alignItems: 'flex-start' }}>
          <Box sx={{ display: { xs: 'none', md: 'block' }, width: '23%', flexShrink: 0, borderRight: '1px solid #f0f0f0', pr: 3 }}>
            <FilterSidebar 
              priceRange={priceRange} setPriceRange={setPriceRange} 
              selectedBrands={selectedBrands} setSelectedBrands={setSelectedBrands}
              selectedAvailability={selectedAvailability} setSelectedAvailability={setSelectedAvailability}
              selectedSizes={selectedSizes} setSelectedSizes={setSelectedSizes}
              selectedProductTypes={selectedProductTypes} setSelectedProductTypes={setSelectedProductTypes}
              selectedTags={selectedTags} setSelectedTags={setSelectedTags}
              categories={categories.map(c => c.name)}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
          </Box>

          <Box sx={{ flexGrow: 1, width: { xs: '100%', md: '77%' }, overflow: 'hidden' }}>
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              <LayoutSwitcher gridCols={gridCols} setGridCols={setGridCols} totalProducts={sortedProducts.length} sortBy={sortBy} setSortBy={setSortBy} />
            </Box>

            <Grid container spacing={{ xs: 2, md: 3 }}>
              {sortedProducts.map((product) => (
                <Grid key={product._id || product.id} size={{ xs: 6, sm: 6, md: gridCols === 2 ? 6 : gridCols === 3 ? 4 : 3 }}>
                  <ProductCard product={product} gridCols={gridCols} />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>
      </Box>

      {/* Sub-module Dynamic Mobile Drawer */}
      <MobileDrawer
        open={drawerOpen} onClose={() => setDrawerOpen(false)}
        activeSub={drawerActiveSubFilter} setActiveSub={setDrawerActiveSubFilter}
        products={products} draftPrice={draftPriceRange} setDraftPrice={setDraftPriceRange}
        draftBrands={draftBrands} setDraftBrands={setDraftBrands}
        draftAvailability={draftAvailability} setDraftAvailability={setDraftAvailability}
        draftSizes={draftSizes} setDraftSizes={setDraftSizes}
        draftProductTypes={draftProductTypes} setDraftProductTypes={setDraftProductTypes}
        draftTags={draftTags} setDraftTags={setDraftTags}
        draftSortBy={draftSortBy} setDraftSortBy={setDraftSortBy}
        onApply={handleApplyFilters} onClearAll={handleClearAllDrafts} onClearSub={handleClearSubFilter}
      />
    </Box>
  );
};

export default Categories;