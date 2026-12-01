import React from 'react';
import { Box, Typography, Stack, Paper } from '@mui/material';
import { motion } from 'framer-motion';

const steps = [
  {
    number: 1,
    title: 'Register',
    description:
      'Schools can register Junior and Senior Secondary school choirs to participate in the competition by filling out the online registration form.',
  },
  {
    number: 2,
    title: 'Pay',
    description:
      'Complete your enrollment by making payment immediately after registration. This confirms your school’s participation in the competition, as a notification message of enrollment would be sent after payment is confirmed.',
  },
  {
    number: 3,
    title: 'Attend the Choral Challenge Workshop',
    description:
      'All participating schools are required to attend a pre-event orientation workshop. This session introduces the competition’s structure and other technical information necessary for success in the competition.',
  },
  {
    number: 4,
    title: 'Compete and Win',
    description:
      'With your team prepared, your choir will perform at the Choral Challenge. Top schools from the state level advance to the final — with a chance to win cash prizes, musical instruments, etc., and perform at the Winners Concert.',
  },
];

const HowItWorks = () => {
  return (
    <Box
      component="section"
      sx={{ py: { xs: 6, md: 10 }, px: { xs: 2, sm: 3 }, backgroundColor: '#FFF8F9' }}
    >
      <Typography
        variant="h5"
        fontWeight="bold"
        textAlign="center"
        gutterBottom
        sx={{ fontSize: { xs: '1.35rem', md: '1.5rem' } }}
      >
        How It Works
      </Typography>

      <Box sx={{ position: 'relative', maxWidth: 800, mx: 'auto', mt: { xs: 4, md: 6 } }}>
        {/* Vertical line */}
        <Box
          sx={{
            position: 'absolute',
            top: { xs: 24, sm: 32 },
            left: { xs: 15, sm: 19 },
            width: 2,
            height: { xs: 'calc(100% - 48px)', sm: 'calc(100% - 64px)' },
            backgroundColor: '#C8A2C8',
            zIndex: 0,
          }}
        />

        <Stack spacing={{ xs: 4, md: 6 }}>
          {steps.map(({ number, title, description }, index) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <Box sx={{ position: 'relative', pl: { xs: 5, sm: 6 } }}>
                {/* Number badge */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: { xs: 32, sm: 40 },
                    height: { xs: 32, sm: 40 },
                    backgroundColor: '#581845',
                    color: '#fff',
                    fontWeight: 'bold',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: { xs: 16, sm: 20 },
                    zIndex: 1,
                  }}
                >
                  {number}
                </Box>

                {/* Card */}
                <Paper
                  elevation={0}
                  sx={{
                    width: '100%',
                    backgroundColor: '#F6EDF0',
                    p: { xs: 2, sm: 3 },
                    borderRadius: 3,
                    position: 'relative',
                  }}
                >
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {description}
                  </Typography>
                </Paper>
              </Box>
            </motion.div>
          ))}
        </Stack>
      </Box>
    </Box>
  );
};

export default HowItWorks;

