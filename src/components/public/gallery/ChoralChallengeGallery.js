// src/components/gallery/ChoralChallengeGallery.js
import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Box,
  Typography,
  Dialog,
  DialogContent,
  IconButton,
  ButtonBase,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const navButtonSx = (side) => ({
  position: 'absolute',
  top: '50%',
  [side]: { xs: 4, sm: 10 },
  zIndex: 2,
  color: 'white',
  transform: 'translateY(-50%)',
  backgroundColor: 'rgba(0,0,0,0.5)',
  '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
});

const ChoralChallengeGallery = ({ title, description, images, altPrefix = 'Choral Challenge' }) => {
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const startXRef = useRef(null);

  const handleImageClick = (index) => {
    setCurrentIndex(index);
    setOpen(true);
  };

  const handleClose = useCallback(() => setOpen(false), []);

  const handlePrev = useCallback(
    () => setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1)),
    [images.length]
  );

  const handleNext = useCallback(
    () => setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1)),
    [images.length]
  );

  // Keyboard support
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, handleNext, handlePrev, handleClose]);

  // Swipe support
  const handleTouchStart = (e) => {
    startXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (startXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - startXRef.current;
    if (deltaX > 50) handlePrev(); // swipe right → previous
    else if (deltaX < -50) handleNext(); // swipe left → next
    startXRef.current = null;
  };

  return (
    <Box
      component="section"
      sx={{ py: { xs: 6, md: 8 }, px: { xs: 2, sm: 4, md: 6 }, textAlign: 'center' }}
    >
      <Typography
        variant="h5"
        gutterBottom
        sx={{ fontSize: { xs: '1.35rem', md: '1.5rem' } }}
      >
        {title}
      </Typography>

      <Typography
        variant="body1"
        sx={{ maxWidth: 1152, mx: 'auto', mb: { xs: 3, md: 5 }, lineHeight: 1.7 }}
      >
        {description}
      </Typography>

      {/* Thumbnail grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          },
          gap: { xs: 1, sm: 2 },
          maxWidth: 1152,
          mx: 'auto',
          mb: 4,
        }}
      >
        {images.map((img, index) => (
          <ButtonBase
            key={index}
            onClick={() => handleImageClick(index)}
            aria-label={`Open photo ${index + 1} of ${images.length}`}
            sx={{
              display: 'block',
              borderRadius: 2,
              overflow: 'hidden',
              boxShadow: 2,
              transition: 'transform 0.3s',
              '&:hover': { transform: 'scale(1.02)' },
            }}
          >
            <Box
              component="img"
              src={img}
              alt={`${altPrefix} photo ${index + 1}`}
              loading="lazy"
              sx={{
                display: 'block',
                width: '100%',
                aspectRatio: '352 / 230',
                objectFit: 'cover',
              }}
            />
          </ButtonBase>
        ))}
      </Box>

      {/* Lightbox Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        PaperProps={{
          sx: {
            m: { xs: 1, sm: 4 },
            width: '100%',
            maxWidth: { xs: 'calc(100% - 16px)', sm: 'min(900px, calc(100% - 64px))' },
            bgcolor: '#000',
          },
        }}
      >
        <DialogContent
          sx={{ position: 'relative', p: 0, overflow: 'hidden' }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <IconButton
            aria-label="Close"
            onClick={handleClose}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              zIndex: 2,
              color: 'white',
              backgroundColor: 'rgba(0,0,0,0.5)',
              '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
            }}
          >
            <CloseIcon />
          </IconButton>

          <IconButton aria-label="Previous photo" onClick={handlePrev} sx={navButtonSx('left')}>
            <ArrowBackIosNewIcon />
          </IconButton>

          <IconButton aria-label="Next photo" onClick={handleNext} sx={navButtonSx('right')}>
            <ArrowForwardIosIcon />
          </IconButton>

          <Box
            component="img"
            src={images[currentIndex]}
            alt={`${altPrefix} photo ${currentIndex + 1}`}
            sx={{
              display: 'block',
              width: '100%',
              height: 'auto',
              maxHeight: '85vh',
              objectFit: 'contain',
            }}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default ChoralChallengeGallery;
