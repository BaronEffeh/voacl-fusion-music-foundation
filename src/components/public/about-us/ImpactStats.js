import React from 'react';
import { Box, Typography, Paper, Avatar } from '@mui/material';
import {
  Person as PersonIcon,
  School as SchoolIcon,
  Celebration as ConcertIcon,
} from '@mui/icons-material';

const stats = [
  {
    title: 'Student Performers',
    value: '1,000+',
    icon: <PersonIcon fontSize="large" />,
    bgColor: '#fdddf8',
  },
  {
    title: 'Participating Schools',
    value: '6',
    icon: <SchoolIcon fontSize="large" />,
    bgColor: '#ffe1ae',
  },
  {
    title: 'Workshops & Concerts',
    value: '2',
    icon: <ConcertIcon fontSize="large" />,
    bgColor: '#ffd9d4',
  },
];

const ImpactStats = () => {
  return (
    <Box
      component="section"
      sx={{
        backgroundColor: '#fef6f8',
        py: { xs: 6, md: 8 },
        px: { xs: 2, sm: 4, md: 8 },
        textAlign: 'center',
      }}
    >
      <Typography
        variant="h5"
        fontWeight="bold"
        gutterBottom
        sx={{ fontSize: { xs: '1.35rem', md: '1.5rem' } }}
      >
        Our Impact In Numbers
      </Typography>

      <Typography
        variant="body2"
        sx={{ maxWidth: 1152, mx: 'auto', mb: { xs: 3, md: 4 }, lineHeight: 1.7 }}
      >
        Each year, we document the reach and results of our programs — from number of student
        participants to events hosted.
        This reflects our commitment to transparency and growth, emphasizing our vision and mission
        achievements.
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: 'repeat(3, 1fr)',
          },
          gap: { xs: 2.5, md: 4 },
          maxWidth: 1000,
          mx: 'auto',
        }}
      >
        {stats.map((item) => (
          <Paper
            key={item.title}
            elevation={0}
            sx={{
              backgroundColor: item.bgColor,
              borderRadius: 3,
              py: 4,
              px: 2,
              pt: { xs: 4, md: 6 },
              minHeight: 244,
              width: '100%',
              maxWidth: { xs: 420, md: 'none' },
              justifySelf: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <Avatar sx={{ bgcolor: 'transparent', mb: 1 }}>
              <Box sx={{ color: '#72254b', display: 'flex' }}>{item.icon}</Box>
            </Avatar>
            <Typography variant="body1" mb={2}>
              {item.title}
            </Typography>
            <Typography variant="h5" fontWeight="bold" mt={1}>
              {item.value}
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

export default ImpactStats;


