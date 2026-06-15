import React, { useState } from 'react';
import {
  Box,
  Typography,
  Stack,
  FormControlLabel,
  Checkbox,
  Divider,
  Slider,
  InputBase
} from '@mui/material';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

const FilterSidebar = ({
  priceRange,
  setPriceRange,
  selectedBrands = [],
  setSelectedBrands,
  selectedAvailability = [],
  setSelectedAvailability,
  selectedSizes = [],
  setSelectedSizes,
  selectedProductTypes = [],
  setSelectedProductTypes,
  selectedTags = [],
  setSelectedTags,
  activeTab,
  setActiveTab
}) => {
  const [sizeOpen, setSizeOpen] = useState(true);
  const [productTypeOpen, setProductTypeOpen] = useState(true);
  const [moreFilterOpen, setMoreFilterOpen] = useState(true);


  return (
    <Box sx={{ width: '100%', pr: { md: 1 }, boxSizing: 'border-box' }}>
      <Typography
        variant="h5"
        fontWeight="700"
        sx={{ letterSpacing: 0.5, mb: 4, fontFamily: 'serif' }}
      >
        Filter:
      </Typography>


      <Typography variant="body1" fontWeight="700" mb={2}>
        Collection
      </Typography>
      <Stack spacing={1.5} mb={4}>
        {[
          'Athletic Footwear',
          'Boots for Every Occasion',
          'Luxury Leather Shoes',
          'Sandals & Slides',
          "Sneakerhead's Haven"
        ].map((name, index) => {
          const isActive = activeTab === index;
          return (
            <Typography
              key={name}
              onClick={() => setActiveTab && setActiveTab(index)}
              sx={{
                fontSize: '0.95rem',
                color: isActive ? '#000' : '#666',
                fontWeight: isActive ? '600' : '400',
                textDecoration: isActive ? 'underline' : 'none',
                cursor: 'pointer',
                '&:hover': { color: '#000' }
              }}
            >
              {name}
            </Typography>
          );
        })}
      </Stack>

      <Divider sx={{ my: 3, borderColor: '#f0f0f0' }} />


      <Typography variant="body1" fontWeight="700" mb={2}>
        Availability
      </Typography>
      <Stack spacing={1} mb={4}>
        {['In stock', 'Out of stock'].map((status) => {
          const isChecked = selectedAvailability.includes(status);
          return (
            <FormControlLabel
              key={status}
              control={
                <Checkbox
                  checked={isChecked}
                  onChange={() => {
                    if (isChecked) {
                      setSelectedAvailability(selectedAvailability.filter(a => a !== status));
                    } else {
                      setSelectedAvailability([...selectedAvailability, status]);
                    }
                  }}
                  size="small"
                  sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }}
                />
              }
              label={<Typography variant="body2" color="#333">{status}</Typography>}
            />
          );
        })}
      </Stack>

      <Divider sx={{ my: 3, borderColor: '#f0f0f0' }} />


      <Typography variant="body1" fontWeight="700" mb={2}>
        Price
      </Typography>
      <Box sx={{ px: 1, mb: 3 }}>
        <Slider
          value={priceRange}
          onChange={(e, val) => setPriceRange(val)}
          min={0}
          max={30}
          sx={{
            color: '#000',
            height: 3,
            '& .MuiSlider-thumb': { width: 14, height: 14, bgcolor: '#fff', border: '2px solid #000' },
            '& .MuiSlider-track': { bgcolor: '#000' },
            '& .MuiSlider-rail': { bgcolor: '#ccc' }
          }}
        />
      </Box>
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <Box sx={{ border: '1px solid #ccc', px: 1.5, py: 0.8, display: 'flex', alignItems: 'center', width: '100%' }}>
          <Typography variant="body2" color="text.secondary" sx={{ mr: 1 }}>$</Typography>
          <InputBase value={Number(priceRange[0]).toFixed(2)} type="text" readOnly sx={{ fontSize: '0.9rem', fontWeight: 500 }} />
        </Box>
        <Box sx={{ border: '1px solid #ccc', px: 1.5, py: 0.8, display: 'flex', alignItems: 'center', width: '100%' }}>
          <Typography variant="body2" color="text.secondary" sx={{ mr: 1 }}>$</Typography>
          <InputBase value={Number(priceRange[1]).toFixed(2)} type="text" readOnly sx={{ fontSize: '0.9rem', fontWeight: 500 }} />
        </Box>
      </Box>

      <Divider sx={{ my: 3, borderColor: '#f0f0f0' }} />


      <Typography variant="body1" fontWeight="700" mb={2}>
        Brand
      </Typography>
      <Stack spacing={1} mb={4}>
        {['ComfortCreek', 'EcoStride', 'ProSteps', 'RetroSole', 'SprintMax'].map((brand) => {
          const isChecked = selectedBrands.includes(brand);
          return (
            <FormControlLabel
              key={brand}
              control={
                <Checkbox
                  checked={isChecked}
                  onChange={() => {
                    if (isChecked) {
                      setSelectedBrands(selectedBrands.filter(b => b !== brand));
                    } else {
                      setSelectedBrands([...selectedBrands, brand]);
                    }
                  }}
                  size="small"
                  sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }}
                />
              }
              label={<Typography variant="body2" color="#333">{brand}</Typography>}
            />
          );
        })}
      </Stack>

      <Divider sx={{ my: 3, borderColor: '#f0f0f0' }} />


      <Box
        onClick={() => setSizeOpen(!sizeOpen)}
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', mb: 2 }}
      >
        <Typography variant="body1" fontWeight="700">Size</Typography>
        {sizeOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      </Box>

      {sizeOpen && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
          {[6, 7, 8].map((sizeVal) => {
            const isChecked = selectedSizes.includes(sizeVal);
            return (
              <Box
                key={sizeVal}
                onClick={() => {
                  if (isChecked) {
                    setSelectedSizes(selectedSizes.filter(s => s !== sizeVal));
                  } else {
                    setSelectedSizes([...selectedSizes, sizeVal]);
                  }
                }}
                sx={{
                  width: 40, height: 40, border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
                  bgcolor: isChecked ? '#000' : '#fff', color: isChecked ? '#fff' : '#000', '&:hover': { borderColor: '#000' }
                }}
              >
                {sizeVal}
              </Box>
            );
          })}
        </Box>
      )}

      <Divider sx={{ my: 3, borderColor: '#f0f0f0' }} />


      <Box
        onClick={() => setProductTypeOpen(!productTypeOpen)}
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', mb: 2 }}
      >
        <Typography variant="body1" fontWeight="700">Product type</Typography>
        {productTypeOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      </Box>

      {productTypeOpen && (
        <Stack spacing={1} mb={4}>
          {['Running Shoes', 'Sneakers', 'Work Shoes'].map((pType) => {
            const isChecked = selectedProductTypes.includes(pType);
            return (
              <FormControlLabel
                key={pType}
                control={
                  <Checkbox
                    checked={isChecked}
                    onChange={() => {
                      if (isChecked) {
                        setSelectedProductTypes(selectedProductTypes.filter(t => t !== pType));
                      } else {
                        setSelectedProductTypes([...selectedProductTypes, pType]);
                      }
                    }}
                    size="small"
                    sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }}
                  />
                }
                label={<Typography variant="body2" color="#333">{pType}</Typography>}
              />
            );
          })}
        </Stack>
      )}

      <Divider sx={{ my: 3, borderColor: '#f0f0f0' }} />


      <Box
        onClick={() => setMoreFilterOpen(!moreFilterOpen)}
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', mb: 2 }}
      >
        <Typography variant="body1" fontWeight="700">More Filter</Typography>
        {moreFilterOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      </Box>

      {moreFilterOpen && (
        <Stack spacing={1} mb={2}>
          {['Casual', 'Comfort', 'Cushioned', 'Durable', 'Leather', 'Lightweight'].map((tagVal) => {
            const isChecked = selectedTags.includes(tagVal);
            return (
              <FormControlLabel
                key={tagVal}
                control={
                  <Checkbox
                    checked={isChecked}
                    onChange={() => {
                      if (isChecked) {
                        setSelectedTags(selectedTags.filter(t => t !== tagVal));
                      } else {
                        setSelectedTags([...selectedTags, tagVal]);
                      }
                    }}
                    size="small"
                    sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }}
                  />
                }
                label={<Typography variant="body2" color="#333">{tagVal}</Typography>}
              />
            );
          })}
        </Stack>
      )}
    </Box>
  );
};

export default FilterSidebar;