import React from 'react';
import { Box, Drawer, Typography, IconButton, Button, List, ListItem, ListItemButton, Select, MenuItem, Slider, InputBase, Stack, FormControlLabel, Checkbox } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const MobileDrawer = ({
  open,
  onClose,
  activeSub,
  setActiveSub,
  products,
  draftPrice,
  setDraftPrice,
  draftBrands,
  setDraftBrands,
  draftAvailability,
  setDraftAvailability,
  draftSizes,
  setDraftSizes,
  draftProductTypes,
  setDraftProductTypes,
  draftTags,
  setDraftTags,
  draftSortBy,
  setDraftSortBy,
  onApply,
  onClearAll,
  onClearSub
}) => {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' } }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2.5, borderBottom: '1px solid #f0f0f0' }}>
        {activeSub ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <IconButton onClick={() => setActiveSub(null)} sx={{ p: 0, color: '#000' }}>
              <ArrowBackIcon />
            </IconButton>
            <Typography variant="h6" fontWeight="700" sx={{ textTransform: 'capitalize' }}>
              {activeSub === 'product_type' ? 'Product Type' : activeSub === 'more_filters' ? 'More Filters' : activeSub}
            </Typography>
          </Box>
        ) : (
          <Box>
            <Typography variant="h6" fontWeight="700">Filter and sort</Typography>
          </Box>
        )}
        <IconButton onClick={onClose} sx={{ color: '#000' }}><CloseIcon /></IconButton>
      </Box>

      {/* Body Content */}
      <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 3 }}>
        {activeSub === null ? (
          <List disablePadding>
            {[
              { label: 'Price', value: 'price' },
              { label: 'Brand', value: 'brand' },
              { label: 'Availability', value: 'availability' },
              { label: 'Size', value: 'size' },
              { label: 'Product type', value: 'product_type' },
              { label: 'More filters', value: 'more_filters' },
            ].map((item) => (
              <ListItem key={item.value} disablePadding sx={{ borderBottom: '1px solid #f9f9f9', py: 0.5 }}>
                <ListItemButton onClick={() => setActiveSub(item.value)} sx={{ px: 0, display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body1" sx={{ color: '#000', fontWeight: 500, fontSize: '0.95rem' }}>{item.label}</Typography>
                  <ChevronRightIcon sx={{ color: '#000', fontSize: '1.2rem' }} />
                </ListItemButton>
              </ListItem>
            ))}

            <Box sx={{ mt: 3 }}>
              <Typography variant="body2" color="#666" sx={{ mb: 1, fontWeight: '600' }}>Sort by:</Typography>
              <Select
                value={draftSortBy}
                onChange={(e) => setDraftSortBy(e.target.value)}
                fullWidth
                size="small"
                sx={{ borderRadius: 0, '& .MuiOutlinedInput-notchedOutline': { borderRadius: 0, borderColor: '#ccc' } }}
              >
                <MenuItem value="Alphabetically, A-Z">Alphabetically, A-Z</MenuItem>
                <MenuItem value="Alphabetically, Z-A">Alphabetically, Z-A</MenuItem>
                <MenuItem value="Price, low to high">Price, low to high</MenuItem>
                <MenuItem value="Price, high to low">Price, high to low</MenuItem>
              </Select>
            </Box>
          </List>
        ) : (
          <Box>
            {activeSub === 'price' && (
              <Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>The highest price is $25.00</Typography>
                <Box sx={{ px: 1, mb: 4 }}>
                  <Slider value={draftPrice} onChange={(e, val) => setDraftPrice(val)} min={0} max={25} sx={{ color: '#000' }} />
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Box sx={{ border: '1px solid #ccc', px: 1.5, py: 0.8, display: 'flex', width: '100%' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mr: 1 }}>$</Typography>
                    <InputBase value={draftPrice[0]} type="number" sx={{ fontSize: '0.9rem' }} onChange={(e) => setDraftPrice([Number(e.target.value), draftPrice[1]])} />
                  </Box>
                  <Box sx={{ border: '1px solid #ccc', px: 1.5, py: 0.8, display: 'flex', width: '100%' }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mr: 1 }}>$</Typography>
                    <InputBase value={draftPrice[1]} type="number" sx={{ fontSize: '0.9rem' }} onChange={(e) => setDraftPrice([draftPrice[0], Number(e.target.value)])} />
                  </Box>
                </Box>
              </Box>
            )}

            {activeSub === 'brand' && (
              <Stack spacing={1}>
                {['UrbanStep', 'TrailGear', 'TrendyFeet', 'ComfortCreek', 'EcoStride', 'ProSteps', 'RetroSole', 'SprintMax'].map((brand) => (
                  <FormControlLabel
                    key={brand}
                    control={<Checkbox checked={draftBrands.includes(brand)} size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} onChange={() => draftBrands.includes(brand) ? setDraftBrands(draftBrands.filter(b => b !== brand)) : setDraftBrands([...draftBrands, brand])} />}
                    label={<Typography variant="body2" color="#333">{brand}</Typography>}
                  />
                ))}
              </Stack>
            )}

            {activeSub === 'availability' && (
              <Stack spacing={1}>
                {['In stock', 'Out of stock'].map((status) => (
                  <FormControlLabel
                    key={status}
                    control={<Checkbox checked={draftAvailability.includes(status)} size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} onChange={() => draftAvailability.includes(status) ? setDraftAvailability(draftAvailability.filter(a => a !== status)) : setDraftAvailability([...draftAvailability, status])} />}
                    label={<Typography variant="body2" color="#333">{status}</Typography>}
                  />
                ))}
              </Stack>
            )}

            {activeSub === 'size' && (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                {[6, 7, 8].map((sizeVal) => {
                  const isChecked = draftSizes.includes(sizeVal);
                  return (
                    <Box
                      key={sizeVal}
                      onClick={() => isChecked ? setDraftSizes(draftSizes.filter(s => s !== sizeVal)) : setDraftSizes([...draftSizes, sizeVal])}
                      sx={{ width: 44, height: 44, border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontWeight: '600', bgcolor: isChecked ? '#000' : '#fff', color: isChecked ? '#fff' : '#000' }}
                    >
                      {sizeVal}
                    </Box>
                  );
                })}
              </Box>
            )}

            {activeSub === 'product_type' && (
              <Stack spacing={1}>
                {['Running Shoes', 'Sneakers', 'Work Shoes'].map((pType) => (
                  <FormControlLabel
                    key={pType}
                    control={<Checkbox checked={draftProductTypes.includes(pType)} size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} onChange={() => draftProductTypes.includes(pType) ? setDraftProductTypes(draftProductTypes.filter(t => t !== pType)) : setDraftProductTypes([...draftProductTypes, pType])} />}
                    label={<Typography variant="body2" color="#333">{pType}</Typography>}
                  />
                ))}
              </Stack>
            )}

            {activeSub === 'more_filters' && (
              <Stack spacing={1}>
                {['Casual', 'Comfort', 'Cushioned', 'Durable', 'Leather', 'Lightweight'].map((tagVal) => (
                  <FormControlLabel
                    key={tagVal}
                    control={<Checkbox checked={draftTags.includes(tagVal)} size="small" sx={{ color: '#ccc', '&.Mui-checked': { color: '#000' } }} onChange={() => draftTags.includes(tagVal) ? setDraftTags(draftTags.filter(t => t !== tagVal)) : setDraftTags([...draftTags, tagVal])} />}
                    label={<Typography variant="body2" color="#333">{tagVal}</Typography>}
                  />
                ))}
              </Stack>
            )}
          </Box>
        )}
      </Box>

      {/* Sticky Bottom Actions footer bar */}
      <Box sx={{ p: 2.5, borderTop: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', bgcolor: '#fff' }}>
        <Typography variant="body2" onClick={activeSub ? () => onClearSub(activeSub) : onClearAll} sx={{ textDecoration: 'underline', cursor: 'pointer', fontWeight: 600, color: '#333' }}>
          {activeSub ? 'Clear' : 'Clear all'}
        </Typography>
        <Button variant="contained" onClick={onApply} sx={{ bgcolor: '#7ac1bc', color: '#fff', borderRadius: 0, px: 5, py: 1.2, fontWeight: 600, boxShadow: 'none', '&:hover': { bgcolor: '#65a8a3', boxShadow: 'none' } }}>
          APPLY
        </Button>
      </Box>
    </Drawer>
  );
};

export default MobileDrawer;