import React from 'react';
import { Box, Typography, Avatar } from '@mui/material';
import Ezekwuaku from '../../../assets/team_images/chinyere-eze.png';
import Ejiga from '../../../assets/team_images/ejiga-anthony.jpg';
import Okeleke from '../../../assets/team_images/okeleke-amaka.jpg';
import Iyomo from '../../../assets/team_images/iyomo-irewole.png';
import Chidinma from '../../../assets/team_images/chidinma-cynthia.png';

const team = [
  {
    name: 'Ezekwuaku Chinyere P.',
    role: 'Executive Director',
    image: Ezekwuaku,
  },
  {
    name: 'Ejiga Anthony Ejiga',
    role: 'Secretary',
    image: Ejiga,
  },
  {
    name: 'Okeleke Amaka Linda',
    role: 'Communications Director',
    image: Okeleke,
  },
  {
    name: 'Iyomo Irewole',
    role: 'Programme Director',
    image: Iyomo,
  },
  {
    name: 'Chidinma Cynthia E.',
    role: 'Media Director',
    image: Chidinma,
  },
];

const TeamSection = () => {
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
        Meet The Team
      </Typography>

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          // gap is 16px on xs and 32px from sm up; item widths below match it
          gap: { xs: 2, sm: 4 },
          maxWidth: 1200,
          mx: 'auto',
          mt: { xs: 3, md: 4 },
        }}
      >
        {team.map((member) => (
          <Box
            key={member.name}
            sx={{
              // 2 per row on xs, 3 per row on sm/md, 5 per row from lg
              width: {
                xs: 'calc(50% - 8px)',
                sm: 'calc(33.333% - 21.34px)',
                lg: 'calc(20% - 25.6px)',
              },
              minWidth: 0,
            }}
          >
            <Avatar
              src={member.image}
              alt={member.name}
              sx={{
                width: { xs: 96, sm: 120 },
                height: { xs: 96, sm: 120 },
                mx: 'auto',
                mb: 2,
                '& img': { objectPosition: 'top' },
              }}
            />
            <Typography
              fontWeight="bold"
              sx={{ fontSize: { xs: '0.95rem', sm: '1rem' }, wordBreak: 'break-word' }}
            >
              {member.name}
            </Typography>
            <Typography variant="body2">{member.role}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default TeamSection;

