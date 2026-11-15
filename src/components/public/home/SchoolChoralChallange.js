import React from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import SccImage from '../../../assets/school-choral-challenge.jpg';

const SchoolChoralChallenge = () => {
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
        {/* Image Section */}
        <Box sx={{ flex: { md: '1 1 55%' }, width: '100%', minWidth: 0 }}>
          <Box
            component="img"
            src={SccImage}
            alt="Vocal Fusion Team"
            sx={{
              display: 'block',
              width: '100%',
              height: 'auto',
              aspectRatio: { xs: '4 / 3', md: '3 / 2' },
              maxHeight: { xs: 300, sm: 400 },
              objectFit: 'cover',
              boxShadow: 3,
            }}
          />
        </Box>

        {/* Text Section */}
        <Box sx={{ flex: { md: '1 1 45%' }, width: '100%', minWidth: 0 }}>
          <Typography
            variant="h4"
            fontWeight="bold"
            gutterBottom
            sx={{ fontSize: { xs: '1.75rem', md: '2.125rem' } }}
          >
            Schools’ Choral Challenge
          </Typography>

          <Typography
            variant="body1"
            sx={{
              lineHeight: { xs: 1.7, md: '30px' },
              textAlign: { xs: 'left', md: 'justify' },
              mb: 0,
            }}
          >
            Every year, schools from across the nation gather for a celebration of harmony,
            teamwork, and youthful talent. The School’s Choral Challenge is more than a
            competition — it’s a platform where students build confidence, friendships,
            and unforgettable memories through music.
          </Typography>

          <Button
            variant="contained"
            color="error"
            component={RouterLink}
            to="/register"
            sx={{ mt: 3, width: { xs: '100%', sm: 'auto' } }}
          >
            Click here to register
          </Button>
        </Box>
      </Stack>
    </Box>
  );
};

export default SchoolChoralChallenge;






// import React from 'react';
// import { Box, Typography, Button, Grid } from '@mui/material';
// import { Link as RouterLink } from 'react-router-dom';
// import SccImage from '../../../assets/school-choral-challenge.jpg';

// const SchoolChoralChallange = () => {
//   return (
//     <Box
//       sx={{
//         py: { xs: 6, md: 10 },
//         px: { xs: 2, md: 8 },
//         // backgroundColor: '#fff7f7',
//       }}
//     >
//       <Grid
//         container
//         spacing={4}
//         alignItems="center"
//         justifyContent="space-between"
//         direction={{ xs: 'column', md: 'row' }}
//       >
//         {/* Image Section */}
//         <Grid item xs={12} md={6} sx={{width: "666px"}}>
//           <Box
//             component="img"
//             src={SccImage}
//             alt="Vocal Fusion Team"
//             sx={{
//               width: '100%',
//               maxHeight: 400,
//               objectFit: 'cover',
//             //   borderRadius: 2,
//               boxShadow: 3,
//             }}
//           />
//         </Grid>

//         {/* Text Section */}
//         <Grid item xs={12} md={6} sx={{width: "400px"}}>
//           <Box sx={{ pr: { md: 1 } }}>
//             <Typography variant="h4" fontWeight="bold" gutterBottom>
//               Schools’ Choral Challenge
//             </Typography>
//             <Typography variant="body1" paragraph sx={{lineHeight: "30px", textAlign: "justify"}}>
//               Every year, schools from across the nation gather for a celebration of harmony, 
//               teamwork, and youthful talent. The School’s Choral Challenge is more than a 
//               competition — it’s a platform where students build confidence, friendships, 
//               and unforgettable memories through music.
//             </Typography>
//             <Button
//               variant="contained"
//               color="error"
//               component={RouterLink}
//               to="/register"
//               sx={{ mt: 2 }}
//             >
//               Click here to register
//             </Button>
//           </Box>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// };

// export default SchoolChoralChallange;
