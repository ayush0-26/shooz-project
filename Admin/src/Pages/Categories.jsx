import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, TextField, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Stack } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState('');
  const [editingId, setEditingId] = useState(null);

  
  const fetchCategories = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/categories');
      const data = await res.json();
      if (res.ok) setCategories(data.categories);
    } catch (err) {
      console.error("Error fetching categories:", err.message);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  
  const handleSaveCategory = async (e) => {
    e.preventDefault();
    if (!categoryName.trim()) return;

    try {
      const url = editingId 
        ? `http://localhost:5000/api/categories/update/${editingId}`
        : 'http://localhost:5000/api/categories/add';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: categoryName })
      });

      if (res.ok) {
        setCategoryName('');
        setEditingId(null);
        fetchCategories(); 
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  
  const handleEditTrigger = (cat) => {
    setCategoryName(cat.name);
    setEditingId(cat._id);
  };

  
  const handleDeleteCategory = async (id) => {
    if (!window.confirm("Is category ko uda dein? Saare linked shoes display hona band ho sakte hain.")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/categories/delete/${id}`, { method: 'DELETE' });
      if (res.ok) fetchCategories();
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: '#fcfcfc', minHeight: '100vh' }}>
      <Typography variant="h5" fontWeight="700" mb={4}>Manage Store Categories</Typography>

     
      <Paper component="form" onSubmit={handleSaveCategory} sx={{ p: 3, mb: 4, borderRadius: 2, boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
          <TextField
            label={editingId ? "Update Category Name" : "New Category Name"}
            variant="outlined"
            size="small"
            fullWidth
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            required
          />
          <Button
            type="submit"
            variant="contained"
            startIcon={editingId ? <EditIcon /> : <AddIcon />}
            sx={{ bgcolor: '#111', height: '40px', px: 4, whiteSpace: 'nowrap', textTransform: 'none', '&:hover': { bgcolor: '#000' } }}
          >
            {editingId ? "Update Category" : "Add Category"}
          </Button>
          {editingId && (
            <Button variant="text" color="secondary" onClick={() => { setEditingId(null); setCategoryName(''); }}>
              Cancel
            </Button>
          )}
        </Stack>
      </Paper>

      
      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
        <Table>
          <TableHead sx={{ bgcolor: '#f8f9fa' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: '600' }}>Category Name</TableCell>
              <TableCell sx={{ fontWeight: '600' }} align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {categories.length === 0 ? (
              <TableRow>
                <TableCell colSpan={2} align="center" sx={{ py: 3, color: '#888' }}>
                  No categories found in MongoDB. Create one above!
                </TableCell>
              </TableRow>
            ) : (
              categories.map((cat) => (
                <TableRow key={cat._id} hover>
                  <TableCell sx={{ fontWeight: '600', color: '#222' }}>{cat.name}</TableCell>
                  <TableCell align="center">
                    <IconButton color="primary" onClick={() => handleEditTrigger(cat)} sx={{ mr: 1 }}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDeleteCategory(cat._id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Categories;