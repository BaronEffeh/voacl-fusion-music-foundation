import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  CircularProgress,
  MenuItem,
  Alert,
} from "@mui/material";
import axios from "axios";

const API_BASE_URL = "https://vocal-fusion.onrender.com";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    sender_name: "",
    email: "",
    subject: "",
    phone: "",
    content: "",
    school_id: null,
  });

  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  /** Fetch schools for dropdown */
  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/schools?limit=100`);
        const data = res.data.schools || res.data;

        setSchools(data);
      } catch (err) {
        console.error("Failed to load schools:", err);
      }
    };

    fetchSchools();
  }, []);

  const handleChange = (e) => {
    let value = e.target.value;

    if (e.target.name === "school_id") {
      value = value === "" ? null : Number(value);
    }

    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      await axios.post(`${API_BASE_URL}/messages`, formData);

      setSuccessMsg("Your message has been sent successfully!");

      setFormData({
        sender_name: "",
        email: "",
        subject: "",
        phone: "",
        content: "",
        school_id: null,
      });
    } catch (err) {
      console.error("Contact form error:", err);

      const backendMsg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Failed to send message. Please try again.";

      setErrorMsg(backendMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      component="section"
      sx={{
        display: "flex",
        justifyContent: "center",
        px: { xs: 2, sm: 3 },
        py: { xs: 4, md: 8 },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 4 },
          borderRadius: 2,
          border: "1px solid #ddd",
          maxWidth: 500,
          width: "100%",
        }}
      >
        <Typography variant="h6" gutterBottom>
          Send Us a Message
        </Typography>

        {successMsg && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {successMsg}
          </Alert>
        )}
        {errorMsg && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {errorMsg}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Full Name"
            name="sender_name"
            autoComplete="name"
            required
            value={formData.sender_name}
            onChange={handleChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Email Address"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={handleChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Subject"
            name="subject"
            required
            value={formData.subject}
            onChange={handleChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Phone Number (Optional)"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            margin="normal"
          />

          {/* SCHOOL DROPDOWN */}
          <TextField
            fullWidth
            select
            label="School / Organization (Optional)"
            name="school_id"
            value={formData.school_id ?? ""}
            onChange={handleChange}
            margin="normal"
            SelectProps={{
              MenuProps: { PaperProps: { sx: { maxHeight: 320 } } },
            }}
          >
            <MenuItem value="">None</MenuItem>
            {schools.map((school) => (
              <MenuItem
                key={school.id}
                value={school.id}
                sx={{ whiteSpace: "normal" }}
              >
                {school.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            label="Message"
            name="content"
            multiline
            required
            minRows={4}
            value={formData.content}
            onChange={handleChange}
            margin="normal"
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{
              mt: 2,
              bgcolor: "#b71c1c",
              "&:hover": { bgcolor: "#a31414" },
              textTransform: "none",
              borderRadius: 2,
              py: 1.2,
            }}
          >
            {loading ? <CircularProgress size={24} sx={{ color: "#fff" }} /> : "Submit"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default ContactForm;

