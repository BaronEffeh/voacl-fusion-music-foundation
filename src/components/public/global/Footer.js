import React from 'react';
import { Box, Typography, IconButton, Link } from '@mui/material';
import {
  Twitter,
  Facebook,
  Instagram,
  Phone,
  Email,
  YouTube,
} from '@mui/icons-material';

const socialLinks = [
  { label: 'Twitter', href: 'https://twitter.com', Icon: Twitter, external: true },
  { label: 'Facebook', href: 'https://facebook.com', Icon: Facebook, external: true },
  { label: 'Instagram', href: 'https://instagram.com', Icon: Instagram, external: true },
  { label: 'Call', href: 'tel:+2347012928822', Icon: Phone },
  { label: 'Email', href: 'mailto:info@vocalfusion.org', Icon: Email },
  { label: 'YouTube', href: 'https://youtube.com', Icon: YouTube, external: true },
];

const iconHoverStyle = {
  color: '#67355E',
  fontSize: { xs: 26, sm: 32 },
  transition: 'transform 0.3s ease, color 0.3s ease',
  '&:hover': {
    transform: 'scale(1.3)',
    color: '#BA1A1A',
  },
};

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{ backgroundColor: '#fef6f8', textAlign: 'center', pt: { xs: 4, md: 6 } }}
    >
      <Typography variant="h6" gutterBottom sx={{ px: 2 }}>
        Connect with Us
      </Typography>

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: { xs: 0.5, sm: 2, md: 3 },
          px: 2,
          mb: { xs: 4, md: 6 },
        }}
      >
        {socialLinks.map(({ label, href, Icon, external }) => (
          <IconButton
            key={label}
            aria-label={label}
            href={href}
            {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
            sx={{ p: { xs: 1, sm: 1.25 } }}
          >
            <Icon sx={iconHoverStyle} />
          </IconButton>
        ))}
      </Box>

      <Box sx={{ backgroundColor: '#BA1A1A', py: 2, px: 2 }}>
        <Typography
          variant="body2"
          color="white"
          sx={{ lineHeight: 1.8, wordBreak: 'break-word' }}
        >
          &copy; Copyright {new Date().getFullYear()}. Vocal Fusion Music Foundation
          <Box
            component="span"
            sx={{ display: { xs: 'block', sm: 'inline' }, ml: { sm: 1 } }}
          >
            | Powered by{' '}
            <Link
              href="https://baroneffeh.github.io/baron_effeh_portfolio/"
              target="_blank"
              rel="noopener noreferrer"
              underline="hover"
              sx={{ color: 'inherit', fontWeight: 600 }}
            >
              BaronEffeh
            </Link>
          </Box>
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;

