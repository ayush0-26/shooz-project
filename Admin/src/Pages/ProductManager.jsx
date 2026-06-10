import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Tabs, Tab, Paper } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

import StatsOverview from '../Components/StatsOverview';
import ProductTable from '../Components/ProductTable';
import AddProductModal from '../Components/AddProductModal';

const categoriesList = [
  { name: "Athletic Footwear", banner: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1200" },
  { name: "Boots for Every Occasion", banner: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=1200" },
  { name: "Luxury Leather Shoes", banner: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=1200" },
  { name: "Sandals & Slides", banner: "https://images.unsplash.com/photo-1603487742131-4160ec99930a?w=1200" },
  { name: "Sneakerhead's Haven", banner: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1200" }
];

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [selectedTab, setSelectedTab] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProductForEdit, setSelectedProductForEdit] = useState(null); // 👈 Tracks edit selection object

  const activeCategoryName = categoriesList[selectedTab].name;

  // 📥 READ operation loop
  const fetchProducts = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/products/all');
      const data = await res.json();
      if (res.ok) setProducts(data);
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => p.category === activeCategoryName);
  const averageValuation = filteredProducts.length 
    ? (filteredProducts.reduce((acc, curr) => acc + curr.price, 0) / filteredProducts.length).toFixed(2) 
    : 0;

  // 📤 CREATE or UPDATE controller dispatcher execution
  const handleSaveOrUpdateProduct = async (formDataObject) => {
    try {
      let url = 'http://localhost:5000/api/products/add';
      let method = 'POST';

      // Agar selectedProductForEdit me data hai, toh route badal kar UPDATE method lagao
      if (selectedProductForEdit) {
        url = `http://localhost:5000/api/products/update/${selectedProductForEdit._id}`;
        method = 'PUT';
      }

      const res = await fetch(url, { method, body: formDataObject });

      if (res.ok) {
        fetchProducts(); // Refresh cloud elements array lists
        setModalOpen(false);
        setSelectedProductForEdit(null); // reset edit state
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleEditClickTrigger = (productObj) => {
    setSelectedProductForEdit(productObj);
    setModalOpen(true);
  };

  // ❌ DELETE handler logic execution row mapping
  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/products/delete/${id}`, { method: 'DELETE' });
      if (res.ok) fetchProducts();
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: '#fcfcfc', minHeight: '100vh' }}>
      
      {/* 1. HORIZONTAL NAVIGATION BAR */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3, bgcolor: '#fff', borderRadius: 1 }}>
        <Tabs value={selectedTab} onChange={(e, newVal) => setSelectedTab(newVal)} variant="scrollable" scrollButtons="auto">
          {categoriesList.map((cat, idx) => {
            const count = products.filter(p => p.category === cat.name).length;
            return <Tab key={idx} label={`${cat.name} (${count})`} sx={{ textTransform: 'none', fontWeight: 'bold' }} />;
          })}
        </Tabs>
      </Box>

      {/* 2. DYNAMIC HERO BANNER */}
      <Paper sx={{ position: 'relative', height: '160px', borderRadius: 3, mb: 4, overflow: 'hidden', backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${categoriesList[selectedTab].banner})`, backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
        <Typography variant="h4" sx={{ fontWeight: 800, textTransform: 'capitalize' }}>{activeCategoryName}</Typography>
      </Paper>

      {/* ACTION HEADER BAR */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" fontWeight="700">Inventory Items List</Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          onClick={() => { setSelectedProductForEdit(null); setModalOpen(true); }}
          sx={{ bgcolor: '#111', textTransform: 'none', '&:hover': { bgcolor: '#000' } }}
        >
          Add New Product
        </Button>
      </Box>

      <StatsOverview productsCount={filteredProducts.length} categoriesCount={categoriesList.length} averageValuation={averageValuation} />
      
      <ProductTable 
        products={filteredProducts.map(p => ({ ...p, id: p._id }))} 
        onEdit={handleEditClickTrigger} 
        onDelete={handleDeleteProduct} 
      />

      <AddProductModal 
        open={modalOpen} 
        onClose={() => { setModalOpen(false); setSelectedProductForEdit(null); }} 
        categories={categoriesList.map(c => c.name)} 
        onSave={handleSaveOrUpdateProduct}
        editData={selectedProductForEdit} 
      />

    </Box>
  );
};

export default ProductManager;