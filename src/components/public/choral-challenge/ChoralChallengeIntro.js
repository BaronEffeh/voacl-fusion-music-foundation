// src/components/choral-challange/ChoralChallangeIntro.js
import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const ChoralChallangeIntro = () => {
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

        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/choral-challenge-intro.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 0,
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: {
            xs: 'rgba(0, 0, 0, 0.6)',
            md: 'linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 100%)',
          },
          zIndex: 1,
        },
      }}
    >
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
          Choral Challenge is Here!
        </Typography>

        <Typography
          variant="body1"
          sx={{ lineHeight: 1.7, mb: 3, fontSize: { xs: '1rem', md: '1.1rem' } }}
        >
          The School’s Choral Challenge is a national platform for student choirs to showcase
          harmony, teamwork, and musical excellence. It's more than a competition — it's a movement.
        </Typography>

        <Button
          variant="contained"
          color="error"
          component={RouterLink}
          to="/register"
          sx={{
            fontWeight: 'bold',
            borderRadius: '16px',
            height: 48,
            px: 4,
            width: { xs: '100%', sm: 'auto' },
          }}
        >
          Join the Competition
        </Button>
      </Box>
    </Box>
  );
};

export default ChoralChallangeIntro;

