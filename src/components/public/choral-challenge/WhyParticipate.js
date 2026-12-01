import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import WhoWeAre from '../../../assets/why-participate-img.jpg';

const WhyParticipate = () => {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        px: { xs: 2, sm: 4, md: 8 },
        maxWidth: 1400,
        mx: 'auto',
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 4, md: 6 }}
        alignItems="center"
      >
        {/* Text Section */}
        <Box sx={{ flex: { md: '1 1 50%' }, width: '100%', minWidth: 0 }}>
          <Typography
            variant="h4"
            fontWeight="bold"
            gutterBottom
            sx={{ fontSize: { xs: '1.75rem', md: '2.125rem' } }}
          >
            Why Participate?
          </Typography>

          <Typography
            variant="body1"
            sx={{ lineHeight: 1.7, textAlign: { xs: 'left', md: 'justify' } }}
          >
            Every year, schools from across Nigeria converge for the Choral Challenge — Vocal Fusion’s
            flagship musical competition that does more than crown winners. It inspires transformation.
            This thrilling event empowers students by building confidence and refining their public
            performance skills. It promotes music education by strengthening each school’s creative
            culture, and fosters connection as choirs share the stage with peers from across the
            nation. More than just a competition, the Choral Challenge is a platform for recognition,
            celebration, and growth — with awards, trophies, and concert opportunities awaiting the
            most outstanding performances.
          </Typography>
        </Box>

        {/* Image Section */}
        <Box sx={{ flex: { md: '1 1 50%' }, width: '100%', minWidth: 0 }}>
          <Box
            component="img"
            src={WhoWeAre}
            alt="Choral Challenge participants"
            sx={{
              display: 'block',
              width: '100%',
              height: 'auto',
              maxHeight: { xs: 280, sm: 360, md: 400 },
              objectFit: 'cover',
              borderRadius: 2,
              boxShadow: 3,
            }}
          />
        </Box>
      </Stack>
    </Box>
  );
};

export default WhyParticipate;
