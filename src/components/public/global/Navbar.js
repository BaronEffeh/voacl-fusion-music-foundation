// src/components/global/Navbar.js
import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Button,
  Stack,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import Logo from '../../../assets/logo.png';

const menuItems = ['Home', 'About', 'Choral Challenge', 'Events', 'Gallery', 'Contact Us'];

const getPath = (text) =>
  text === 'Home' ? '/' : `/${text.toLowerCase().replace(/ /g, '-')}`;

const ACTIVE_COLOR = '#BA1A1A';

const Navbar = () => {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const toggleDrawer = (open) => () => setDrawerOpen(open);

  const logo = (
    <Box
      component={RouterLink}
      to="/"
      sx={{ display: 'flex', alignItems: 'center' }}
      onClick={toggleDrawer(false)}
    >
      <Box
        component="img"
        src={Logo}
        alt="Logo"
        sx={{ height: { xs: 40, md: 50 }, width: 'auto' }}
      />
    </Box>
  );

  const registerButton = (extraSx = {}) => (
    <Button
      variant="outlined"
      color="error"
      component={RouterLink}
      to="/register"
      onClick={toggleDrawer(false)}
      sx={{
        background: '#FFFFFF',
        borderRadius: '16px',
        height: 48,
        textTransform: 'none',
        whiteSpace: 'nowrap',
        ...extraSx,
      }}
    >
      Register Now
    </Button>
  );

  return (
    <>
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={{
          px: { xs: 2, md: '30px' },
          backdropFilter: 'blur(10px)',
          bgcolor: 'rgba(255, 247, 249, 0.9)',
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          {logo}

          {/* Desktop links */}
          <Stack
            direction="row"
            spacing={{ md: 1, lg: 3 }}
            sx={{ display: { xs: 'none', md: 'flex' } }}
          >
            {menuItems.map((text) => {
              const path = getPath(text);
              return (
                <Button
                  key={text}
                  component={RouterLink}
                  to={path}
                  sx={{
                    color: isActive(path) ? ACTIVE_COLOR : '#000',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {text}
                </Button>
              );
            })}
          </Stack>

          {/* Desktop register button */}
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>{registerButton()}</Box>

          {/* Mobile hamburger */}
          <IconButton
            aria-label="Open navigation menu"
            edge="end"
            onClick={toggleDrawer(true)}
            sx={{ display: { xs: 'inline-flex', md: 'none' }, color: '#000' }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          zIndex: (theme) => theme.zIndex.drawer + 2,
        }}
        PaperProps={{
          sx: {
            width: { xs: '80vw', sm: 320 },
            maxWidth: 360,
            bgcolor: 'rgba(255, 247, 249, 0.98)',
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 2,
            py: 1.5,
          }}
        >
          {logo}
          <IconButton aria-label="Close navigation menu" onClick={toggleDrawer(false)}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider />

        <List sx={{ flexGrow: 1, py: 1 }}>
          {menuItems.map((text) => {
            const path = getPath(text);
            const active = isActive(path);
            return (
              <ListItem key={text} disablePadding>
                <ListItemButton
                  component={RouterLink}
                  to={path}
                  selected={active}
                  onClick={toggleDrawer(false)}
                  sx={{
                    py: 1.5,
                    px: 3,
                    '&.Mui-selected': { bgcolor: 'rgba(186, 26, 26, 0.08)' },
                    '&.Mui-selected:hover': { bgcolor: 'rgba(186, 26, 26, 0.12)' },
                  }}
                >
                  <ListItemText
                    primary={text}
                    primaryTypographyProps={{
                      sx: {
                        color: active ? ACTIVE_COLOR : '#000',
                        textTransform: 'uppercase',
                        fontWeight: active ? 600 : 400,
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Divider />

        <Box sx={{ p: 2 }}>{registerButton({ width: '100%' })}</Box>
      </Drawer>
    </>
  );
};

export default Navbar;






// // src/components/global/Navbar.js
// import React from 'react';
// import { AppBar, Toolbar, Button, Stack } from '@mui/material';
// import { Link as RouterLink, useLocation } from 'react-router-dom';
// import Logo from '../../../assets/logo.png';

// const Navbar = () => {
//   const location = useLocation();

//   const menuItems = ['Home', 'About', 'Choral Challenge', 'Events', 'Gallery', 'Contact Us'];

//   // const getPath = (text) => `/${text.toLowerCase().replace(/ /g, '-')}`;
//   const getPath = (text) => text === 'Home' ? '/' : `/${text.toLowerCase().replace(/ /g, '-')}`;
//   // const isActive = (path) => location.pathname === path;
//   const isActive = (path) =>
//   path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);


//   return (
//     // <AppBar position="static" color="transparent" elevation={0} sx={{ px: "30px" }}>
//     <AppBar
//       position="sticky"
//       color="transparent"
//       elevation={0}
//       sx={{
//         px: "30px",
//         backdropFilter: 'blur(10px)',
//         bgcolor: 'rgba(255, 247, 249, 0.9)', 
//         zIndex: (theme) => theme.zIndex.drawer + 1,
//       }}
//     >

//       <Toolbar sx={{ justifyContent: 'space-between' }}>
//         <RouterLink to="/"><img src={Logo} alt="Logo" style={{ height: 50 }} /></RouterLink>

//         <Stack direction="row" spacing={3}>
//           {menuItems.map((text) => {
//             const path = getPath(text);
//             return (
//               <Button
//                 key={text}
//                 component={RouterLink}
//                 to={path}
//                 sx={{
//                   color: isActive(path) ? '#BA1A1A' : '#000',
//                   // fontWeight: 'bold',
//                   textTransform: 'uppercase',
//                 }}
//               >
//                 {text}
//               </Button>
//             );
//           })}
//         </Stack>

//         <Button
//           variant="outlined"
//           color="error"
//           component={RouterLink}
//           to="/register"
//           sx={{
//             // fontWeight: 'bold',
//             background: '#FFFFFF',
//             borderRadius: '16px',
//             height: 48,
//             textTransform: 'none',
//           }}
//         >
//           Register Now
//         </Button>
//       </Toolbar>
//     </AppBar>
//   );
// };

// export default Navbar;
