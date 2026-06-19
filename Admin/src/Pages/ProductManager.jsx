import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Tabs, Tab, Paper } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

import StatsOverview from '../Components/StatsOverview';
import ProductTable from '../Components/ProductTable';
import AddProductModal from '../Components/AddProductModal';

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [dbCategories, setDbCategories] = useState([]); 
  const [selectedTab, setSelectedTab] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProductForEdit, setSelectedProductForEdit] = useState(null); 

 
  const defaultBanner = "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1200";

  
  const loadDashboardData = async () => {
    try {
      
      const pRes = await fetch('http://localhost:5000/api/products/all');
      const pData = await pRes.json();
      if (pRes.ok) setProducts(pData);

      
      const cRes = await fetch('http://localhost:5000/api/categories');
      const cData = await cRes.json();
      if (cRes.ok) setDbCategories(cData.categories);
    } catch (err) {
      console.error("Dashboard engine failed:", err.message);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  
  const activeCategoryName = dbCategories[selectedTab]?.name || "";

  const filteredProducts = products.filter(p => p.category === activeCategoryName);
  const averageValuation = filteredProducts.length
    ? (filteredProducts.reduce((acc, curr) => acc + curr.price, 0) / filteredProducts.length).toFixed(2)
    : 0;

  const handleSaveOrUpdateProduct = async (formDataObject) => {
    try {
      let url = 'http://localhost:5000/api/products/add';
      let method = 'POST';

      if (selectedProductForEdit) {
        url = `http://localhost:5000/api/products/update/${selectedProductForEdit._id}`;
        method = 'PUT';
      }

      const res = await fetch(url, { method, body: formDataObject });
      if (res.ok) {
        loadDashboardData(); 
        setModalOpen(false);
        setSelectedProductForEdit(null);
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleEditClickTrigger = (productObj) => {
    setSelectedProductForEdit(productObj);
    setModalOpen(true);
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/products/delete/${id}`, { method: 'DELETE' });
      if (res.ok) loadDashboardData();
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: '#fcfcfc', minHeight: '100vh' }}>

    
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3, bgcolor: '#fff', borderRadius: 1 }}>
        <Tabs value={selectedTab} onChange={(e, newVal) => setSelectedTab(newVal)} variant="scrollable" scrollButtons="auto">
          {dbCategories.map((cat, idx) => {
            const count = products.filter(p => p.category === cat.name).length;
            return <Tab key={cat._id} label={`${cat.name} (${count})`} sx={{ textTransform: 'none', fontWeight: 'bold' }} />;
          })}
        </Tabs>
      </Box>

      <Paper sx={{ position: 'relative', height: '160px', borderRadius: 3, mb: 4, overflow: 'hidden', backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${defaultBanner})`, backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
        <Typography variant="h4" sx={{ fontWeight: 800, textTransform: 'capitalize' }}>{activeCategoryName || "Loading..."}</Typography>
      </Paper>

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

      <StatsOverview productsCount={filteredProducts.length} categoriesCount={dbCategories.length} averageValuation={averageValuation} />

      <ProductTable
        products={filteredProducts.map(p => ({ ...p, id: p._id }))}
        onEdit={handleEditClickTrigger}
        onDelete={handleDeleteProduct}
      />

      <AddProductModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setSelectedProductForEdit(null); }}
        categories={dbCategories.map(c => c.name)} 
        onSave={handleSaveOrUpdateProduct}
        editData={selectedProductForEdit}
      />

    </Box>
  );
};

export default ProductManager;