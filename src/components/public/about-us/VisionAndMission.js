import React from 'react';
import { Box, Typography, Stack } from '@mui/material';

const items = [
  {
    title: 'Our Vision',
    body: 'A future where every child experiences the transformative power of music, regardless of background or location.',
  },
  {
    title: 'Our Mission',
    body: 'To inspire and empower students by providing inclusive, music-driven programs that foster talent, teamwork, and confidence in school communities.',
  },
];

const VisionAndMission = () => {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 10 },
        px: { xs: 2, sm: 4, md: 8 },
        backgroundColor: '#EFDEE6',
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 5, md: 8 }}
        alignItems={{ xs: 'center', md: 'flex-start' }}
        justifyContent="space-between"
        sx={{ maxWidth: 1200, mx: 'auto', textAlign: 'center' }}
      >
        {items.map(({ title, body }) => (
          <Box
            key={title}
            sx={{
              flex: { md: '1 1 0' },
              width: '100%',
              maxWidth: { xs: 560, md: 'none' },
              minWidth: 0,
            }}
          >
            <Typography
              variant="h4"
              fontWeight="bold"
              gutterBottom
              sx={{ fontSize: { xs: '1.75rem', md: '2.125rem' } }}
            >
              {title}
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
              {body}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default VisionAndMission;

