// src/components/about-us/AboutUsIntro.js
import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const AboutUsIntro = () => {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: { xs: 480, sm: 560, md: 712 },
        display: 'flex',
        alignItems: 'center',
        color: '#fff',
        px: { xs: 2, sm: 4, md: 8 },
        py: { xs: 8, md: 10 },

        // Background image layer
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/about-intro-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 0,
        },
        // Dark overlay layer (replaces brightness(0.4))
        '&::after': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: {
            xs: 'rgba(0, 0, 0, 0.65)',
            md: 'linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.45) 100%)',
          },
          zIndex: 1,
        },
      }}
    >
      {/* Content sits above both layers */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: 761,
          textAlign: { xs: 'center', md: 'left' },
          mx: { xs: 'auto', md: 0 },
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
          sx={{ fontSize: { xs: '1.75rem', sm: '2.125rem', md: '2.5rem' } }}
        >
          We are VFMF - Music is Life
        </Typography>

        <Typography
          variant="body1"
          sx={{
            lineHeight: 1.7,
            mb: 3,
            fontSize: { xs: '1rem', md: '1.1rem' },
          }}
        >
          We believe that every student has a voice worth hearing. Through choral expression,
          we empower schools, inspire students, and build a generation connected through creativity
          and harmony.
        </Typography>

        <Button
          variant="contained"
          color="error"
          component={RouterLink}
          to="#"
          sx={{
            fontWeight: 'bold',
            borderRadius: '16px',
            height: 48,
            px: 4,
            width: { xs: '100%', sm: 'auto' },
          }}
        >
          Learn More
        </Button>
      </Box>
    </Box>
  );
};

export default AboutUsIntro;
