import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider, CssBaseline, createTheme, responsiveFontSizes } from '@mui/material';
// import theme from './theme';

let theme = createTheme({
  // typography: {
  //   fontFamily: 'inherit',
  // },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { overflowX: 'hidden' },
        'img, video': { maxWidth: '100%', height: 'auto' },
      },
    },
  },
});
theme = responsiveFontSizes(theme);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <App />
  </ThemeProvider>
  // <React.StrictMode>
  //   <App />
  // </React.StrictMode>
);

