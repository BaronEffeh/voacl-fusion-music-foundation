// src/components/YearWinnerReview.js
import React from 'react';
import { Box, Typography } from '@mui/material';

const YearWinnerReview = () => {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        px: { xs: 2, sm: 4, md: 6 },
        textAlign: 'center',
        background: '#FFEEDC',
      }}
    >
      <Typography
        variant="body1"
        sx={{
          maxWidth: 1152,
          mx: 'auto',
          mb: { xs: 3, md: 5 },
          textAlign: 'center',
          fontStyle: 'italic',
          lineHeight: { xs: 1.7, md: 1.8 },
          fontSize: { xs: '0.95rem', md: '1rem' },
        }}
      >
        "Winning the 2025 Choral Challenge was a dream come true for us at St Patrick’s Secondary School,
        Ikpayongo, Benue State. The journey from Day 1 to the final stage was filled with intense
        rehearsals, new friendships, and unforgettable moments. Performing in front of such an amazing
        audience and respected judges pushed us to give our absolute best. What made it even more special
        was how the competition helped us grow as individuals and as a team. We learned discipline,
        harmony, and how to lead with confidence. The workshop sessions before the main event were super
        enlightening — they didn’t just prepare us musically, they built our mindset. We’re grateful to
        Vocal Fusion Music Foundation for the platform and proud to be part of a movement that promotes
        talent, unity, and excellence among Nigerian schools. We’ll never forget this experience — and
        yes, we’ll definitely be back next year to defend our title!"
      </Typography>

      <Typography
        variant="h6"
        fontWeight="bold"
        sx={{ fontSize: { xs: '1.1rem', md: '1.25rem' } }}
      >
        Daniel Obagwu
      </Typography>
      <Typography sx={{ fontSize: { xs: '0.95rem', md: '1.05rem' } }}>
        St Patrick’s Secondary School, Ikpayongo, Benue State
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mt: 0.5, fontSize: { xs: '0.85rem', md: '0.9rem' } }}
      >
        Winner, School’s Choral Challenge 2025
      </Typography>
    </Box>
  );
};

export default YearWinnerReview;

