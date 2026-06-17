import React from "react";
import { Box, Grid, Typography, Divider, Stack, IconButton } from "@mui/material";
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward'; 

import ShoozLogo from "../../assets/logo.webp";
import PaymentImg from "../../assets/payment.png";

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <Box sx={{ background: "#f4f3ec", color: "#222222", pt: 8, pb: 4 }}>

            {/* ✅ FIXED 1: Alignment parameters locked perfectly inside the wrapper sx property */}
            <Grid
                container
                spacing={4}
                sx={{
                    px: { xs: 3, md: 10 },
                    pb: 6,
                    alignItems: "flex-start",
                    justifyContent: "space-between"
                }}
            >
                {/* COLUMN 1: INFORMATION */}
                <Grid item xs={12} sm={6} md={2.2}>
                    <Typography
                        variant="body2"
                        fontWeight="600"
                        letterSpacing="1.5px"
                        sx={{ mb: 3, color: '#000000', textTransform: 'uppercase', fontSize: '0.85rem' }}
                    >
                        INFOMATION
                    </Typography>
                    <Stack spacing={1.5}>
                        {['About Us', 'Privacy Policy', 'Returns Policy', 'Shipping Policy', 'Terms & Conditions'].map((text) => (
                            <Typography
                                key={text}
                                variant="body2"
                                sx={{
                                    color: '#222222',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem',
                                    transition: 'color 0.2s',
                                    '&:hover': { color: '#e57373' }
                                }}
                            >
                                {text}
                            </Typography>
                        ))}
                    </Stack>
                </Grid>

                {/* COLUMN 2: QUICK LINKS */}
                <Grid item xs={12} sm={6} md={2.2}>
                    <Typography
                        variant="body2"
                        fontWeight="600"
                        letterSpacing="1.5px"
                        sx={{ mb: 3, color: '#000000', textTransform: 'uppercase', fontSize: '0.85rem' }}
                    >
                        QUICK LINKS
                    </Typography>
                    <Stack spacing={1.5}>
                        {['My Account', 'My Cart', 'Size Chart', 'Wishlist', 'Gift Card'].map((text) => (
                            <Typography
                                key={text}
                                variant="body2"
                                sx={{
                                    color: '#222222',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem',
                                    transition: 'color 0.2s',
                                    '&:hover': { color: '#e57373' }
                                }}
                            >
                                {text}
                            </Typography>
                        ))}
                    </Stack>
                </Grid>

                {/* ✅ FIXED 2: Logo column alignment features explicitly moved under sx boundaries to fix DOM warnings */}
                <Grid 
                    item 
                    xs={12} 
                    sm={12} 
                    md={3.2} 
                    sx={{ 
                        textAlign: 'center', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        alignItems: 'center', 
                        gap: 2 
                    }}
                >
                    <Box
                        component="img"
                        src={ShoozLogo}
                        sx={{
                            width: 140,
                            cursor: 'pointer',
                            mb: 1
                        }}
                        onClick={scrollToTop}
                    />
                    <Stack spacing={1.2} sx={{ color: '#222222', fontSize: '0.9rem' }}>
                        <Typography variant="body2">T: + (08) 9055 0269</Typography>
                        <Typography variant="body2">E: example@example.com</Typography>
                        <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                            50 Porana Place, West Casuarinas,<br />
                            Western Australia, Australia.
                        </Typography>
                    </Stack>
                </Grid>

                {/* COLUMN 4: CATEGORIES */}
                <Grid item xs={12} sm={6} md={2.2}>
                    <Typography
                        variant="body2"
                        fontWeight="600"
                        letterSpacing="1.5px"
                        sx={{ mb: 3, color: '#000000', textTransform: 'uppercase', fontSize: '0.85rem' }}
                    >
                        CATEGORIES
                    </Typography>
                    <Stack spacing={1.5}>
                        {['Athletic Footwear', 'Boots for Every Occasion', 'Luxury Leather Shoes', 'Sandals & Slides', 'Sneakerhead’s Haven'].map((text) => (
                            <Typography
                                key={text}
                                variant="body2"
                                sx={{
                                    color: '#222222',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem',
                                    transition: 'color 0.2s',
                                    '&:hover': { color: '#e57373' }
                                }}
                            >
                                {text}
                            </Typography>
                        ))}
                    </Stack>
                </Grid>

                {/* COLUMN 5: SUPPORT */}
                <Grid item xs={12} sm={6} md={2.2}>
                    <Typography
                        variant="body2"
                        fontWeight="600"
                        letterSpacing="1.5px"
                        sx={{ mb: 3, color: '#000000', textTransform: 'uppercase', fontSize: '0.85rem' }}
                    >
                        SUPPORT
                    </Typography>
                    <Stack spacing={1.5}>
                        {['Contact Us', 'Newsletter', 'Gift Cards', 'Sign In', 'My Account'].map((text) => (
                            <Typography
                                key={text}
                                variant="body2"
                                sx={{
                                    color: '#222222',
                                    cursor: 'pointer',
                                    fontSize: '0.9rem',
                                    transition: 'color 0.2s',
                                    '&:hover': { color: '#e57373' }
                                }}
                            >
                                {text}
                            </Typography>
                        ))}
                    </Stack>
                </Grid>

            </Grid>

            <Divider sx={{ borderColor: '#e0dfd5', mx: { xs: 3, md: 10 } }} />

            {/* LOWER COPYRIGHT & BOTTOM ROW AREA */}
            <Stack
                direction={{ xs: "column", md: "row" }}
                justifyContent="space-between"
                alignItems="center"
                sx={{
                    px: { xs: 3, md: 10 },
                    pt: 4,
                    position: 'relative'
                }}
            >
                <Typography variant="body2" sx={{ color: '#222222', fontSize: '0.9rem' }}>
                    Copyright © 2024{" "}
                    <Box
                        component="span"
                        sx={{ color: "#e57373", ml: 0.2, fontWeight: '500' }}
                    >
                        Shooz
                    </Box>
                    . All rights reserved
                </Typography>

                <Stack direction="row" alignItems="center" spacing={3} sx={{ mt: { xs: 3, md: 0 } }}>
                    <Box
                        component="img"
                        src={PaymentImg}
                        onError={(e) => { e.target.style.display = 'none'; }}
                        sx={{
                            height: 24,
                            objectFit: 'contain'
                        }}
                    />
                    <IconButton
                        onClick={scrollToTop}
                        size="small"
                        sx={{
                            border: '1px solid #222222',
                            borderRadius: '50%',
                            bgcolor: 'transparent',
                            color: '#222222',
                            p: 0.8,
                            '&:hover': { bgcolor: '#e0dfd5' }
                        }}
                    >
                        <ArrowUpwardIcon sx={{ fontSize: '1rem' }} />
                    </IconButton>
                </Stack>
            </Stack>

        </Box>
    );
};

export default Footer;