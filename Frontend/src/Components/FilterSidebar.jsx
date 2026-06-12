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

const FilterSidebar = ({ priceRange, setPriceRange }) => {
  const [sizeOpen, setSizeOpen] = useState(true);
  const [productTypeOpen, setProductTypeOpen] = useState(true);
  const [moreFilterOpen, setMoreFilterOpen] = useState(true);

  // Individual states for sizes so they toggle black/white individually when clicked
  const [size6, setSize6] = useState(false);
  const [size7, setSize7] = useState(false);
  const [size8, setSize8] = useState(true); // Default active matching video
  const [size9, setSize9] = useState(false);
  const [size10, setSize10] = useState(false);
  const [size11, setSize11] = useState(false);

  return (
    <Box sx={{ width: '100%', pr: { md: 1 }, boxSizing: 'border-box' }}>
      <Typography
        variant="h5"
        fontWeight="700"
        sx={{ letterSpacing: 0.5, mb: 4, fontFamily: 'serif' }}
      >
        Filter:
      </Typography>

      {/* ================= COLLECTION SECTION ================= */}
      <Typography variant="body1" fontWeight="700" mb={2}>
        Collection
      </Typography>
      <Stack spacing={1.5} mb={4}>
        <Typography sx={{ fontSize: '0.95rem', color: '#000', fontWeight: '600', textDecoration: 'underline', cursor: 'pointer' }}>
          Athletic Footwear (8)
        </Typography>
        <Typography sx={{ fontSize: '0.95rem', color: '#666', fontWeight: '400', cursor: 'pointer', '&:hover': { color: '#000' } }}>
          Boots for Every Occasion (8)
        </Typography>
        <Typography sx={{ fontSize: '0.95rem', color: '#666', fontWeight: '400', cursor: 'pointer', '&:hover': { color: '#000' } }}>
          Luxury Leather Shoes (8)
        </Typography>
        <Typography sx={{ fontSize: '0.95rem', color: '#666', fontWeight: '400', cursor: 'pointer', '&:hover': { color: '#000' } }}>
          Sandals & Slides (8)
        </Typography>
        <Typography sx={{ fontSize: '0.95rem', color: '#666', fontWeight: '400', cursor: 'pointer', '&:hover': { color: '#000' } }}>
          Sneakerhead's Haven (10)
        </Typography>
      </Stack>

      <Divider sx={{ my: 3, borderColor: '#f0f0f0' }} />

      {/* ================= AVAILABILITY SECTION ================= */}
      <Typography variant="body1" fontWeight="700" mb={2}>
        Availability
      </Typography>
      <Stack spacing={1} mb={4}>
        <FormControlLabel
          control={<Checkbox defaultChecked size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
          label={<Typography variant="body2" color="#333">In stock (6)</Typography>}
        />
        <FormControlLabel
          control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
          label={<Typography variant="body2" color="#333">Out of stock (4)</Typography>}
        />
      </Stack>

      <Divider sx={{ my: 3, borderColor: '#f0f0f0' }} />

      {/* ================= PRICE SECTION ================= */}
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

      {/* ================= BRAND SECTION ================= */}
      <Typography variant="body1" fontWeight="700" mb={2}>
        Brand
      </Typography>
      <Stack spacing={1} mb={4}>
        <FormControlLabel
          control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
          label={<Typography variant="body2" color="#333">ComfortCreek (1)</Typography>}
        />
        <FormControlLabel
          control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
          label={<Typography variant="body2" color="#333">EcoStride (1)</Typography>}
        />
        <FormControlLabel
          control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
          label={<Typography variant="body2" color="#333">ProSteps (1)</Typography>}
        />
        <FormControlLabel
          control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
          label={<Typography variant="body2" color="#333">RetroSole (1)</Typography>}
        />
        <FormControlLabel
          control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
          label={<Typography variant="body2" color="#333">SprintMax (1)</Typography>}
        />
      </Stack>

      <Divider sx={{ my: 3, borderColor: '#f0f0f0' }} />

      {/* ================= SIZE SECTION ================= */}
      <Box
        onClick={() => setSizeOpen(!sizeOpen)}
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', mb: 2 }}
      >
        <Typography variant="body1" fontWeight="700">Size</Typography>
        {sizeOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      </Box>

      {sizeOpen && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
          {/* Size 6 */}
          <Box
            onClick={() => setSize6(!size6)}
            sx={{
              width: 40, height: 40, border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
              bgcolor: size6 ? '#000' : '#fff', color: size6 ? '#fff' : '#000', '&:hover': { borderColor: '#000' }
            }}
          >
            6
          </Box>
          {/* Size 7 */}
          <Box
            onClick={() => setSize7(!size7)}
            sx={{
              width: 40, height: 40, border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
              bgcolor: size7 ? '#000' : '#fff', color: size7 ? '#fff' : '#000', '&:hover': { borderColor: '#000' }
            }}
          >
            7
          </Box>
          {/* Size 8 */}
          <Box
            onClick={() => setSize8(!size8)}
            sx={{
              width: 40, height: 40, border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
              bgcolor: size8 ? '#000' : '#fff', color: size8 ? '#fff' : '#000', '&:hover': { borderColor: '#000' }
            }}
          >
            8
          </Box>
          {/* Size 9 */}
          <Box
            onClick={() => setSize9(!size9)}
            sx={{
              width: 40, height: 40, border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
              bgcolor: size9 ? '#000' : '#fff', color: size9 ? '#fff' : '#000', '&:hover': { borderColor: '#000' }
            }}
          >
            9
          </Box>
          {/* Size 10 */}
          <Box
            onClick={() => setSize10(!size10)}
            sx={{
              width: 40, height: 40, border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
              bgcolor: size10 ? '#000' : '#fff', color: size10 ? '#fff' : '#000', '&:hover': { borderColor: '#000' }
            }}
          >
            10
          </Box>
          {/* Size 11 */}
          <Box
            onClick={() => setSize11(!size11)}
            sx={{
              width: 40, height: 40, border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
              bgcolor: size11 ? '#000' : '#fff', color: size11 ? '#fff' : '#000', '&:hover': { borderColor: '#000' }
            }}
          >
            11
          </Box>
        </Box>
      )}

      <Divider sx={{ my: 3, borderColor: '#f0f0f0' }} />

      {/* ================= PRODUCT TYPE SECTION ================= */}
      <Box
        onClick={() => setProductTypeOpen(!productTypeOpen)}
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', mb: 2 }}
      >
        <Typography variant="body1" fontWeight="700">Product type</Typography>
        {productTypeOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      </Box>

      {productTypeOpen && (
        <Stack spacing={1} mb={4}>
          <FormControlLabel
            control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
            label={<Typography variant="body2" color="#333">Running Shoes (2)</Typography>}
          />
          <FormControlLabel
            control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
            label={<Typography variant="body2" color="#333">Sneakers (1)</Typography>}
          />
          <FormControlLabel
            control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
            label={<Typography variant="body2" color="#333">Work Shoes (1)</Typography>}
          />
        </Stack>
      )}

      <Divider sx={{ my: 3, borderColor: '#f0f0f0' }} />

      {/* ================= MORE FILTERS SECTION ================= */}
      <Box
        onClick={() => setMoreFilterOpen(!moreFilterOpen)}
        sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', mb: 2 }}
      >
        <Typography variant="body1" fontWeight="700">More Filter</Typography>
        {moreFilterOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      </Box>

      {moreFilterOpen && (
        <Stack spacing={1} mb={2}>
          <FormControlLabel
            control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
            label={<Typography variant="body2" color="#333">Casual (1)</Typography>}
          />
          <FormControlLabel
            control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
            label={<Typography variant="body2" color="#333">Comfort (2)</Typography>}
          />
          <FormControlLabel
            control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
            label={<Typography variant="body2" color="#333">Cushioned (3)</Typography>}
          />
          <FormControlLabel
            control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
            label={<Typography variant="body2" color="#333">Durable (4)</Typography>}
          />
          <FormControlLabel
            control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
            label={<Typography variant="body2" color="#333">Leather (5)</Typography>}
          />
          <FormControlLabel
            control={<Checkbox size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} />}
            label={<Typography variant="body2" color="#333">Lightweight (6)</Typography>}
          />
        </Stack>
      )}
    </Box>
  );
};

export default FilterSidebar;