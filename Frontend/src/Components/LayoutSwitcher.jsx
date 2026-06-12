import React from 'react';
import { Box, Button, Typography } from '@mui/material';

const LayoutSwitcher = ({ gridCols, setGridCols, totalProducts }) => {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, pb: 1, borderBottom: '1px solid #f5f5f5' }}>
      {/* Grid Switch Buttons */}
      <Box sx={{ display: 'flex', border: '1px solid #e0e0e0', borderRadius: 0.5, overflow: 'hidden', bgcolor: '#fff' }}>
        <Button onClick={() => setGridCols(2)} sx={{ minWidth: 45, py: 0.5, color: '#000', bgcolor: gridCols === 2 ? '#eceece' : '#fff', borderRadius: 0, borderRight: '1px solid #e0e0e0', fontSize: '1rem', fontWeight: 'bold' }}>||</Button>
        <Button onClick={() => setGridCols(3)} sx={{ minWidth: 45, py: 0.5, color: '#000', bgcolor: gridCols === 3 ? '#eceece' : '#fff', borderRadius: 0, borderRight: '1px solid #e0e0e0', fontSize: '1rem', fontWeight: 'bold' }}>|||</Button>
        <Button onClick={() => setGridCols(4)} sx={{ minWidth: 45, py: 0.5, color: '#000', bgcolor: gridCols === 4 ? '#eceece' : '#fff', borderRadius: 0, fontSize: '1rem', fontWeight: '900' }}>||||</Button>
      </Box>

      {/* Info Labels */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <Typography variant="body2" color="#666">
          Sort By: <span style={{ fontWeight: '600', color: '#000', cursor: 'pointer' }}>Alphabetically, A-Z ▼</span>
        </Typography>
        <Typography variant="body2" color="#666" fontWeight="600">
          {totalProducts} Products
        </Typography>
      </Box>
    </Box>
  );
};

export default LayoutSwitcher;