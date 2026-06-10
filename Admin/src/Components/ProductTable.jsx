import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit'; // 👈 Added Edit Icon

const ProductTable = ({ products, onEdit, onDelete }) => {
  return (
    <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
      <Table sx={{ minWidth: 650 }}>
        <TableHead sx={{ bgcolor: '#f8f9fa' }}>
          <TableRow>
            <TableCell sx={{ fontWeight: '600' }}>Image</TableCell>
            <TableCell sx={{ fontWeight: '600' }}>Product Name</TableCell>
            <TableCell sx={{ fontWeight: '600' }}>Brand</TableCell>
            <TableCell sx={{ fontWeight: '600' }}>Category</TableCell>
            <TableCell sx={{ fontWeight: '600' }}>Price</TableCell>
            <TableCell sx={{ fontWeight: '600' }} align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((row) => (
            <TableRow key={row.id} hover>
              <TableCell>
                <Box component="img" src={row.image} alt={row.name} sx={{ width: 50, height: 50, borderRadius: 1.5, objectFit: 'cover' }} />
              </TableCell>
              <TableCell sx={{ fontWeight: '600', color: '#222' }}>{row.name}</TableCell>
              <TableCell>{row.brand}</TableCell>
              <TableCell>{row.category}</TableCell>
              <TableCell sx={{ fontWeight: '600' }}>${row.price}</TableCell>
              <TableCell align="center">
                {/* 📝 UPDATE BUTTON */}
                <IconButton color="primary" onClick={() => onEdit(row)} sx={{ mr: 1 }}>
                  <EditIcon />
                </IconButton>
                {/* ❌ DELETE BUTTON */}
                <IconButton color="error" onClick={() => onDelete(row.id)}>
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProductTable;