import React from 'react';
import { Grid, Card, Typography } from '@mui/material';

const StatsOverview = ({ productsCount, categoriesCount, averageValuation }) => {
  return (
    <Grid container spacing={3} mb={4}>
      <Grid size={{ xs: 12, sm: 4 }}>
        <Card sx={{ p: 3, borderRadius: 2, boxShadow: '0 2px 10px rgba(0,0,0,0.03)' }}>
          <Typography variant="body2" color="text.secondary" fontWeight="500">Total Products</Typography>
          <Typography variant="h3" fontWeight="700" mt={1}>{productsCount}</Typography>
        </Card>
      </Grid>
      
      <Grid size={{ xs: 12, sm: 4 }}>
        <Card sx={{ p: 3, borderRadius: 2, boxShadow: '0 2px 10px rgba(0,0,0,0.03)' }}>
          <Typography variant="body2" color="text.secondary" fontWeight="500">Active Categories</Typography>
          <Typography variant="h3" fontWeight="700" mt={1}>{categoriesCount}</Typography>
        </Card>
      </Grid>
      
      <Grid size={{ xs: 12, sm: 4 }}>
        <Card sx={{ p: 3, borderRadius: 2, boxShadow: '0 2px 10px rgba(0,0,0,0.03)' }}>
          <Typography variant="body2" color="text.secondary" fontWeight="500">Average Valuation</Typography>
          <Typography variant="h3" fontWeight="700" mt={1}>${averageValuation}</Typography>
        </Card>
      </Grid>
    </Grid>
  );
};

export default StatsOverview;