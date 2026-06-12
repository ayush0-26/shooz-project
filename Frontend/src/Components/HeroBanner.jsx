import React from 'react';
import { Paper, Typography } from '@mui/material';

const HeroBanner = ({ categoryName, bannerImage }) => {
  return (
    <Paper 
      elevation={0}
      sx={{ 
        position: 'relative', height: '240px', borderRadius: 0, mb: 4,
        backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${bannerImage})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff'
      }}
    >
      <Typography variant="h3" fontWeight="800" letterSpacing={1}>
        {categoryName}
      </Typography>
    </Paper>
  );
};

export default HeroBanner;