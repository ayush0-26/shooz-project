import React, { useState, useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, Box, Stack, TextField, MenuItem, Button, Typography } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const AddProductModal = ({ open, onClose, categories, onSave, editData }) => {
  const [formData, setFormData] = useState({ name: '', brand: '', price: '', category: '' });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  // 🔄 Jab bhi editData badlega, form fields automatically fill ho jayengi
  useEffect(() => {
    if (editData) {
      setFormData({
        name: editData.name,
        brand: editData.brand,
        price: editData.price,
        category: editData.category
      });
      setImagePreview(editData.image);
    } else {
      setFormData({ name: '', brand: '', price: '', category: '' });
      setImageFile(null);
      setImagePreview('');
    }
  }, [editData, open]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dataToSend = new FormData();
    dataToSend.append('name', formData.name);
    dataToSend.append('brand', formData.brand);
    dataToSend.append('price', formData.price);
    dataToSend.append('category', formData.category);
    if (imageFile) dataToSend.append('image', imageFile);

    onSave(dataToSend);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 3, p: 1 } }}>
      <DialogTitle sx={{ fontWeight: '700', pb: 1 }}>
        {editData ? "Edit Shoe Details" : "Add Product Inventory"}
      </DialogTitle>
      <DialogContent>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
          <Stack spacing={2.5}>
            <TextField label="Product Name" name="name" fullWidth size="small" required value={formData.name} onChange={handleInputChange} />
            <TextField label="Brand Name" name="brand" fullWidth size="small" required value={formData.brand} onChange={handleInputChange} />
            <TextField label="Price ($)" name="price" type="number" fullWidth size="small" required value={formData.price} onChange={handleInputChange} />
            
            <TextField select label="Select Category" name="category" fullWidth size="small" required value={formData.category} onChange={handleInputChange}>
              {categories.map((option) => (
                <MenuItem key={option} value={option}>{option}</MenuItem>
              ))}
            </TextField>

            <Button component="label" variant="outlined" startIcon={<CloudUploadIcon />} sx={{ textTransform: 'none', color: '#555', borderColor: '#ccc', py: 1 }}>
              {editData ? "Change Product Image (Optional)" : "Upload Product Image"}
              <input type="file" accept="image/*" hidden onChange={handleImageUpload} />
            </Button>

            {imagePreview && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 1, border: '1px dashed #ccc', borderRadius: 2 }}>
                <Box component="img" src={imagePreview} sx={{ width: 60, height: 60, borderRadius: 1.5, objectFit: 'cover' }} />
                <Typography variant="caption" color="text.secondary">Image tracking ready</Typography>
              </Box>
            )}

            <Button type="submit" variant="contained" fullWidth sx={{ bgcolor: '#111', color: '#fff', py: 1.2, fontWeight: 'bold', textTransform: 'none', '&:hover': { bgcolor: '#000' } }}>
              {editData ? "Update Inventory Item" : "Save Item to Inventory"}
            </Button>
          </Stack>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AddProductModal;