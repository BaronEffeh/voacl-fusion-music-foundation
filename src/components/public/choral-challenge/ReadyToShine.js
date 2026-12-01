// src/components/choral-challenge/ReadyToShine.js
import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const ReadyToShine = () => {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        px: { xs: 2, sm: 4, md: 6 },
        textAlign: 'center',
      }}
    >
      <Typography
        variant="h5"
        sx={{ mb: { xs: 3, md: 5 }, fontSize: { xs: '1.35rem', md: '1.5rem' } }}
      >
        Like Daniel, are your students ready to shine?
      </Typography>

      <Typography
        variant="body1"
        sx={{
          maxWidth: 1152,
          mx: 'auto',
          mb: 3,
          textAlign: 'center',
          lineHeight: 1.7,
        }}
      >
        Every student has a voice — and the stage is set for it to be heard. The School’s Choral
        Challenge is more than just a competition; it’s an opportunity to build confidence, celebrate
        teamwork, and spark a lifelong love for music. Give your choir the chance to grow, perform, and
        inspire. Their journey to harmony begins with one simple step.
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
          textTransform: 'none',
          width: { xs: '100%', sm: 'auto' },
        }}
      >
        Register your school today
      </Button>
    </Box>
  );
};

export default ReadyToShine;
