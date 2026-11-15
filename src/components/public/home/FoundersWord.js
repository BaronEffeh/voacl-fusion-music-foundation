import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import WhoWeAre from '../../../assets/who-we-are.png';

const FoundersWord = () => {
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
      <Typography
        variant="h5"
        fontWeight="bold"
        textAlign="center"
        gutterBottom
        sx={{ mb: 3, fontSize: { xs: '1.35rem', md: '1.5rem' } }}
      >
        Our Founder’s Words
      </Typography>

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 3, md: 6 }}
        alignItems="center"
        justifyContent="space-between"
      >
        {/* Text Section */}
        <Box sx={{ flex: { md: '1 1 45%' }, width: '100%', minWidth: 0 }}>
          <Typography
            variant="body1"
            sx={{
              lineHeight: 1.8,
              fontStyle: 'italic',
              textAlign: { xs: 'left', md: 'justify' },
            }}
          >
            "Vocal Fusion was born out of a passion to see young voices nurtured with purpose and
            excellence. Music is not just art—it’s a tool for discipline, unity, and expression.
            Through this platform, we raise a generation that sings with heart and leads with vision."
          </Typography>
        </Box>

        {/* Image Section */}
        <Box sx={{ flex: { md: '1 1 55%' }, width: '100%', minWidth: 0 }}>
          <Box
            component="img"
            src={WhoWeAre}
            alt="Founder's Word Image"
            sx={{
              display: 'block',
              width: '100%',
              height: { xs: 220, sm: 280, md: 300 },
              objectFit: 'cover',
              boxShadow: 3,
            }}
          />
        </Box>
      </Stack>
    </Box>
  );
};

export default FoundersWord;







// import React from 'react';
// import { Box, Typography, Grid } from '@mui/material';
// import WhoWeAre from '../../../assets/who-we-are.png';

// const FoundersWord = () => {
//   return (
//     <Box
//       sx={{
//         // textAlign: 'center',
//         height: "528px",
//         py: { xs: 6, md: 10 },
//         px: { xs: 2, md: 8 },
//         // backgroundColor: '#fff7f7',
//       }}
//     >
//         <Typography variant="h5" fontWeight="bold" textAlign='center' mb="24px" gutterBottom>
//           Our Founder’s Words
//         </Typography>
//       <Grid
//         container
//         spacing={1}
//         alignItems="center"
//         justifyContent="space-between"
//         direction={{ xs: 'column', md: 'row' }}
//         gap="32px"
//       >
//         {/* Text Section */}
//         <Grid item xs={12} md={6} sx={{width: "466px"}}>
//           <Box sx={{ pr: { md: 1 } }}>
            
//             <Typography variant="body1" paragraph>
//               "Vocal Fusion was born out of a passion to see young voices nurtured with purpose and 
//               excellence. Music is not just art—it’s a tool for discipline, unity, and expression. 
//               Through this platform, we raise a generation that sings with heart and leads with vision."
//             </Typography>

//           </Box>
//         </Grid>

//         {/* Image Section */}
//         <Grid item xs={12} md={6} sx={{width: "666px"}}>
//           <Box
//             component="img"
//             src={WhoWeAre}
//             alt="Founder's Word Image"
//             sx={{
//               width: '100%',
//               height: '300px',
//               objectFit: 'cover',
//             //   borderRadius: 2,
//               boxShadow: 3,
//             }}
//           />
//         </Grid>
//       </Grid>
//     </Box>
//   );
// };

// export default FoundersWord;
