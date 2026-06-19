import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button, MobileStepper, Grid, Pagination, Container } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ProductCard from '../Components/ProductCard';

import img1 from '../assets/grid-three-1.webp';
import img2 from '../assets/grid-three-2.webp';
import img3 from '../assets/grid-three-3.webp';
const carouselData = [
  {
    subtitle: "STEP INTO STYLE",
    title: "Discover The Latest Trends In Footwear",
    description: "From classic sneakers to trendy boots, our collection has something for everyone.",
    bgImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000", // Replace with your orange shoe img
    btnText: "SHOP NOW"
  },
  {
    subtitle: "ELEVATE YOUR LOOK",
    title: "Find The Perfect Pair Of Shoes To Complete Your Look",
    description: "Explore our wide range of styles, colors, and materials to find the perfect shoes for any occasion.",
    bgImage: "https://images.unsplash.com/photo-1514989940723-e8e5163ccbe8?w=1000", // Replace with your dark purple shoe img
    btnText: "SHOP NOW"
  },
  {
    subtitle: "COMFORT FIRST",
    title: "Discover Shoes That Look Good And Feel Even Better",
    description: "Features comfortable and stylish footwear to keep your feet happy all day long.",
    bgImage: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1000", // Replace with your running/beach img
    btnText: "SHOP NOW"
  }
];

export default function CustomCarousel() {
  const [activeStep, setActiveStep] = useState(0);
  const maxSteps = carouselData.length;

  const [products, setProducts] = useState([]);

  const [page, setPage] = useState(1);
  const productsPerPage = 8;
  const productsSectionRef = useRef(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/products/all');
        const data = await res.json();
        if (res.ok) {
          setProducts(data);
        }
      } catch (err) {
        console.error("Error fetching products on homepage:", err.message);
      }
    };
    fetchProducts();
  }, []);


  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prevStep) => (prevStep + 1) % maxSteps);
    }, 5000);
    return () => clearInterval(timer);
  }, [maxSteps]);


  const handleDotClick = (index) => {
    setActiveStep(index);
  };

  const currentSlide = carouselData[activeStep];

  return (
    <>
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: '80vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          overflow: 'hidden',

          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), url(${currentSlide.bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'background-image 0.5s ease-in-out',
          padding: { xs: '20px', md: '80px' },
          color: '#fff',
        }}
      >

        <Box sx={{ maxWidth: '600px', zIndex: 2 }}>
          <Typography
            variant="overline"
            sx={{ letterSpacing: 2, fontWeight: 'bold', opacity: 0.8 }}
          >
            {currentSlide.subtitle}
          </Typography>

          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 'bold',
              marginY: 2,
              fontSize: { xs: '2.5rem', md: '4rem' }
            }}
          >
            {currentSlide.title}
          </Typography>

          <Typography
            variant="body1"
            sx={{ marginBottom: 4, fontSize: '1.1rem', opacity: 0.9 }}
          >
            {currentSlide.description}
          </Typography>

          <Button
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            sx={{
              backgroundColor: '#e91e63',
              color: '#fff',
              padding: '12px 28px',
              borderRadius: '50px',
              fontWeight: 'bold',
              '&:hover': {
                backgroundColor: '#c2185b',
              }
            }}
          >
            {currentSlide.btnText}
          </Button>
        </Box>


        <Box
          sx={{
            position: 'absolute',
            bottom: 20,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 3,
            backgroundColor: 'transparent',
          }}
        >
          <MobileStepper
            variant="dots"
            steps={maxSteps}
            position="static"
            activeStep={activeStep}
            sx={{
              backgroundColor: 'transparent',
              '& .MuiMobileStepper-dot': {
                backgroundColor: 'rgba(255, 255, 255, 0.5)',
                width: 10,
                height: 10,
                cursor: 'pointer',
                mx: 0.5,
                transition: 'all 0.3s ease',
              },
              '& .MuiMobileStepper-dotActive': {
                backgroundColor: '#e91e63',
                width: 14,
              },
            }}

            nextButton={null}
            backButton={null}
          />

          <Box
            sx={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            {carouselData.map((_, index) => (
              <Box
                key={index}
                onClick={() => handleDotClick(index)}
                sx={{ width: 20, height: 20, cursor: 'pointer', mx: 0.2 }}
              />
            ))}
          </Box>
        </Box>
      </Box>

      <Box>
        <Grid
          container
          spacing={2}
          sx={{ marginTop: 5, marginBottom: 5, px: 6, justifyContent: 'center', alignItems: 'center' }}
        >

          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            {/* This wrapping Box acts as the relative anchor for absolute positioning */}
            <Box sx={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
              <Box
                component="img"
                src={img1}
                alt="Men collection"
                sx={{ width: '100%', height: 'auto', display: 'block' }}
              />

              <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', bgcolor: 'rgba(0,0,0,0.3)' }} />

              <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#fff', textAlign: 'center', zIndex: 2, width: '100%' }}>
                <Typography variant="h6">Trending</Typography>
                <Typography variant="body2">Men collection</Typography>
                <Button variant="contained" sx={{ mt: 1, bgcolor: '#fff', color: '#000', '&:hover': { bgcolor: '#eee' } }}>Shop Now</Button>
              </Box>
            </Box>
          </Grid>


          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box sx={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
              <Box
                component="img"
                src={img2}
                alt="Women collection"
                sx={{ width: '100%', height: 'auto', display: 'block' }}
              />
              <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', bgcolor: 'rgba(0,0,0,0.3)' }} />

              <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#fff', textAlign: 'center', zIndex: 2, width: '100%' }}>
                <Typography variant="h6">Trending</Typography>
                <Typography variant="body2">Women collection</Typography>
                <Button variant="contained" sx={{ mt: 1, bgcolor: '#fff', color: '#000', '&:hover': { bgcolor: '#eee' } }}>Shop Now</Button>
              </Box>
            </Box>
          </Grid>


          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Box sx={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
              <Box
                component="img"
                src={img3}
                alt="Kids collection"
                sx={{ width: '100%', height: 'auto', display: 'block' }}
              />
              <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', bgcolor: 'rgba(0,0,0,0.3)' }} />

              <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#fff', textAlign: 'center', zIndex: 2, width: '100%' }}>
                <Typography variant="h6">Trending</Typography>
                <Typography variant="body2">Kids collection</Typography>
                <Button variant="contained" sx={{ mt: 1, bgcolor: '#fff', color: '#000', '&:hover': { bgcolor: '#eee' } }}>Shop Now</Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Featured Products List with Pagination */}
      <Container maxWidth="lg" sx={{ py: 8 }} ref={productsSectionRef}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h4" fontWeight="800" sx={{ color: '#111', mb: 1.5, letterSpacing: '0.5px' }}>
            Featured Products
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.95rem', fontWeight: '500' }}>
            Explore our curated selection of high-quality premium footwear
          </Typography>
        </Box>

        {products.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 6 }}>
            <Typography variant="body1" color="text.secondary" fontWeight="500">
              No products found in the database.
            </Typography>
          </Box>
        ) : (
          <>
            <Grid container spacing={4}>
              {products
                .slice((page - 1) * productsPerPage, page * productsPerPage)
                .map((product) => (
                  <Grid item xs={12} sm={6} md={3} key={product._id || product.id} sx={{ display: 'flex' }}>
                    <ProductCard product={product} gridCols={4} />
                  </Grid>
                ))}
            </Grid>

            {products.length > productsPerPage && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                <Pagination
                  count={Math.ceil(products.length / productsPerPage)}
                  page={page}
                  onChange={(e, val) => {
                    setPage(val);
                    productsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  sx={{
                    '& .Mui-selected': {
                      bgcolor: '#111 !important',
                      color: '#fff',
                    },
                    '& .MuiPaginationItem-root:hover': {
                      bgcolor: '#eee',
                    }
                  }}
                />
              </Box>
            )}
          </>
        )}
      </Container>
    </>
  );
}