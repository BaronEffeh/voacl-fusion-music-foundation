import React from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import WhoWeAre from '../../../assets/dual-logo.png';

const Overview = () => {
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
        <Box sx={{ flex: { md: '1 1 45%' }, width: '100%', minWidth: 0 }}>
          <Typography
            variant="h4"
            fontWeight="bold"
            gutterBottom
            sx={{ fontSize: { xs: '1.75rem', md: '2.125rem' } }}
          >
            Who we are
          </Typography>

          <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
            Vocal Fusion Music Foundation is a music-based non-governmental organization (NGO)
            dedicated to harnessing the transformative power of music to inspire, educate, and
            empower individuals and communities. Through innovative music programs, workshops, and
            performances, we strive to foster creativity, promote cultural exchange, and build
            bridges between diverse communities.
          </Typography>

          <Button
            variant="contained"
            color="error"
            component={RouterLink}
            to="/about"
            sx={{ mt: 3, width: { xs: '100%', sm: 'auto' } }}
          >
            Read More
          </Button>
        </Box>

        {/* Image Section */}
        <Box
          sx={{
            flex: { md: '1 1 55%' },
            width: '100%',
            minWidth: 0,
            display: 'flex',
            justifyContent: 'center',
            order: { xs: -1, md: 0 }
          }}
        >
          <Box
            component="img"
            src={WhoWeAre}
            alt="Vocal Fusion Team"
            sx={{
              display: 'block',
              width: '100%',
              height: 'auto',
              maxHeight: { xs: 280, sm: 360, md: 400 },
              objectFit: 'contain',
              borderRadius: 2,
            }}
          />
        </Box>
      </Stack>
    </Box>
  );
};

export default Overview;







// import React from 'react';
// import { Box, Typography, Button, Grid } from '@mui/material';
// import { Link as RouterLink } from 'react-router-dom';
// // import WhoWeAre from '../../assets/who-we-are.png';
// import WhoWeAre from '../../../assets/dual-logo.png';

// const Overview = () => {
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
//         {/* Text Section */}
//         <Grid item xs={12} md={6} sx={{width: "466px"}}>
//           <Box sx={{ pr: { md: 1 } }}>
//             <Typography variant="h4" fontWeight="bold" gutterBottom>
//               Who we are
//             </Typography>
//             <Typography variant="body1" paragraph>
//               Vocal Fusion Music Foundation is a music-based non-governmental organization (NGO)
//               dedicated to harnessing the transformative power of music to inspire, educate, and
//               empower individuals and communities. Through innovative music programs, workshops, and
//               performances, we strive to foster creativity, promote cultural exchange, and build
//               bridges between diverse communities.
//             </Typography>
//             <Button
//               variant="contained"
//               color="error"
//               component={RouterLink}
//               to="/about"
//               sx={{ mt: 2 }}
//             >
//               Read More
//             </Button>
//           </Box>
//         </Grid>

//         {/* Image Section */}
//         <Grid item xs={12} md={6} sx={{width: "666px"}}>
//           <Box
//             component="img"
//             src={WhoWeAre}
//             alt="Vocal Fusion Team"
//             sx={{
//               width: '100%',
//               maxHeight: 400,
//               objectFit: 'cover',
//               borderRadius: 2,
//               // boxShadow: 3,
//             }}
//           />
//         </Grid>
//       </Grid>
//     </Box>
//   );
// };

// export default Overview;
