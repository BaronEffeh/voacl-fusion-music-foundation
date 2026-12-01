import React from "react";
import { Box, Typography, Button, Card, CardContent, Divider } from "@mui/material";

const colors = ["#F3B2E329", "#F4BD6F29", "#FFB3AF29", "#62400029"]; 
const outlineColor = ["#814C7729", "#814C7729", "#814C7729", "#814C7729"];

const EventDetail = ({ title, description, buttonText, buttonColor, eventInfo, reverse, index, isLast }) => {
  return (
    <>
      <Box
        display="flex"
        flexDirection={{ xs: "column", md: reverse ? "row-reverse" : "row" }}
        alignItems="stretch"
        justifyContent="space-between"
        mb={6}
      >
        {/* Text Section */}
        <Box flex={{ xs: 1, md: 2 }} p={3}>
          <Typography variant="h5" gutterBottom>
            {title}
          </Typography>
          <Typography variant="body1" paragraph>
            {description}
          </Typography>
          {buttonText && (
            <Button
              variant="contained"
              color={buttonColor || "primary"}
              sx={{ textTransform: "none" }}
            >
              {buttonText}
            </Button>
          )}
        </Box>

        {/* Event Card Section */}
        <Box
          flex={{ xs: 1, md: 1 }}
          p={3}
          display="flex"
          justifyContent="center"
          alignItems="center"
        >
          <Card
            sx={{
              maxWidth: 320,
              width: "100%",
              height: "252px",
              backgroundColor: colors[index % colors.length],
              border: "1px solid",
              borderColor: outlineColor[index % outlineColor.length],
              borderRadius: "16px",
              justifyContent: "center",
              alignItems: "center",
              p: 2,
            }}
          >
            <CardContent>
              <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                {eventInfo.status}
              </Typography>
              <Divider sx={{ mb: 1 }} />
              <Typography variant="body1">
                <strong>Location:</strong> {eventInfo.location}
              </Typography>
              <Typography variant="body1">
                <strong>Date:</strong> {eventInfo.date}
              </Typography>
              <Typography variant="body1">
                <strong>Time:</strong> {eventInfo.time}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Full-width Divider (skip on last item if needed) */}
      {!isLast && (
        <Divider
          sx={{
            width: "100vw",
            position: "relative",
            left: "50%",
            transform: "translateX(-50%)",
            my: 4,
          }}
        />
      )}
    </>
  );
};

export default EventDetail;
