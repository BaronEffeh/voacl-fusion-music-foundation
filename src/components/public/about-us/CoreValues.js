import React from 'react';
import { Box, Typography, Paper, Avatar } from '@mui/material';
import {
  AutoAwesome as CreativityIcon,
  Handshake as CollaborationIcon,
  EmojiEvents as ExcellenceIcon,
  Lightbulb as EmpowermentIcon,
} from '@mui/icons-material';

const values = [
  {
    title: 'Creativity',
    description: 'We nurture self-expression through artistic freedom.',
    icon: <CreativityIcon fontSize="large" />,
    bgColor: '#fff1ea',
  },
  {
    title: 'Collaboration',
    description: 'We bridge gaps between schools, regions, and people, through music.',
    icon: <CollaborationIcon fontSize="large" />,
    bgColor: '#f3e6ec',
  },
  {
    title: 'Excellence',
    description: 'We promote discipline, quality, and consistency, through our programs.',
    icon: <ExcellenceIcon fontSize="large" />,
    bgColor: '#f9e6e6',
  },
  {
    title: 'Empowerment',
    description: 'We bring out the best in every young performer, driving confidence.',
    icon: <EmpowermentIcon fontSize="large" />,
    bgColor: '#f5f1ee',
  },
];

const CoreValues = () => {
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
        gutterBottom
        fontWeight="bold"
        sx={{ fontSize: { xs: '1.35rem', md: '1.5rem' } }}
      >
        Core Values
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
          gap: { xs: 2.5, md: 4 },
          maxWidth: 1200,
          mx: 'auto',
          mt: { xs: 3, md: 4 },
        }}
      >
        {values.map((value) => (
          <Paper
            key={value.title}
            elevation={0}
            sx={{
              backgroundColor: value.bgColor,
              borderRadius: 3,
              p: 3,
              minHeight: 272,
              width: '100%',
              maxWidth: { xs: 420, sm: 'none' },
              justifySelf: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <Avatar
              sx={{
                bgcolor: '#fff',
                mb: 2,
                width: { xs: 80, sm: 100 },
                height: { xs: 80, sm: 100 },
              }}
            >
              <Box sx={{ color: '#72254b', display: 'flex' }}>{value.icon}</Box>
            </Avatar>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              {value.title}
            </Typography>
            <Typography variant="body2" sx={{ color: '#333', lineHeight: 1.6 }}>
              {value.description}
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
};

export default CoreValues;
