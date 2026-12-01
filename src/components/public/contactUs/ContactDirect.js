import React from "react";
import { Box, Typography, Paper, Stack, Link } from "@mui/material";

const cardSx = {
  p: { xs: 2.5, sm: 3 },
  borderRadius: 2,
  boxShadow: "0px 1px 4px rgba(0,0,0,0.1)",
  textAlign: "center",
  width: "100%",
  maxWidth: { xs: 420, sm: 360 },
  flex: { sm: "1 1 0" },
  minWidth: 0,
  overflowWrap: "anywhere",
};

const ContactDirect = () => {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 8 },
        px: { xs: 2, sm: 4 },
        textAlign: "center",
        bgcolor: "#EFDEE6",
        mt: { xs: 2, md: 4 },
      }}
    >
      <Typography variant="h6" gutterBottom>
        Prefer to reach us directly?
      </Typography>
      <Typography variant="body1" sx={{ mb: { xs: 3, md: 4 } }}>
        You can send an email or call us using the details below:
      </Typography>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 2, sm: 3, md: 4 }}
        justifyContent="center"
        alignItems={{ xs: "center", sm: "stretch" }}
        sx={{ maxWidth: 800, mx: "auto" }}
      >
        <Paper elevation={0} sx={cardSx}>
          <Typography>
            Email:{" "}
            <Link href="mailto:hello@vocalfusion.org.ng" underline="hover">
              hello@vocalfusion.org.ng
            </Link>
          </Typography>
        </Paper>

        <Paper elevation={0} sx={cardSx}>
          <Typography>
            Phone:{" "}
            <Link href="tel:+2341112223334" underline="hover">
              +234 111 222 3334
            </Link>
          </Typography>
        </Paper>
      </Stack>
    </Box>
  );
};

export default ContactDirect;



