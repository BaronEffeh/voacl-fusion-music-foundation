import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import WinnersConcertForm from "./WinnersConcertForm";
import VFMSeminarForm from "./VFMSeminarForm";

const EventRegistrationSection = () => {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const [open, setOpen] = useState(false);
  const [activeForm, setActiveForm] = useState(null);

  const handleOpen = (formType) => {
    setActiveForm(formType);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setActiveForm(null);
  };

  return (
    <Box
      component="section"
      sx={{
        textAlign: "center",
        py: { xs: 5, md: 6 },
        px: { xs: 2, sm: 4 },
      }}
    >
      <Typography variant="h6" gutterBottom>
        Want to join us for our events?
      </Typography>
      <Typography
        variant="body1"
        sx={{ maxWidth: 1152, mx: "auto", mb: 3, lineHeight: 1.7 }}
      >
        Take your school's musical journey further by registering for either the Vocal Fusion workshop — a hands-on experience designed to sharpen vocal skills and inspire creativity, or at the prestigious Winners Concert, where the best voices from the Choral Challenge come together to shine on one stage.
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
          maxWidth: { xs: 420, sm: "none" },
          mx: "auto",
        }}
      >
        <Button
          variant="outlined"
          color="error"
          onClick={() => handleOpen("winners")}
          sx={{
            textTransform: "none",
            borderRadius: 2,
            width: { xs: "100%", sm: "auto" },
          }}
        >
          Join us at the Winner's Concert
        </Button>
        <Button
          variant="contained"
          color="error"
          onClick={() => handleOpen("seminar")}
          sx={{
            textTransform: "none",
            borderRadius: 2,
            width: { xs: "100%", sm: "auto" },
          }}
        >
          Register for the VFM Seminar
        </Button>
      </Box>

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        fullScreen={fullScreen}
      >
        <IconButton
          aria-label="Close"
          onClick={handleClose}
          sx={{ position: "absolute", top: 8, right: 8, zIndex: 1 }}
        >
          <CloseIcon />
        </IconButton>

        <DialogContent
          sx={{
            pt: { xs: 7, sm: 5 },
            px: { xs: 2, sm: 3 },
            textAlign: "left",
          }}
        >
          {activeForm === "winners" && <WinnersConcertForm />}
          {activeForm === "seminar" && <VFMSeminarForm />}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default EventRegistrationSection;

