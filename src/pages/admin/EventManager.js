import React, { useState, useEffect } from "react";
import {
  Box,
  Modal,
  Typography,
  TextField,
  Button,
  Grid,
  CircularProgress,
} from "@mui/material";
import { toast } from "react-toastify";

import EventStatsSection from "../../components/admin/eventManager/EventStatsSection";
import EventListSection from "../../components/admin/eventManager/EventListSection";

import {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../../api/events";

export default function EventManager() {
  const [open, setOpen] = useState(false);
  const [events, setEvents] = useState([]);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [editingEvent, setEditingEvent] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    type: "",
    description: "",
    date: "",
    time: "",
    location: "",
  });

  // ============================================================
  // FETCH EVENTS
  // ============================================================

  const fetchEvents = async () => {
    try {
      setLoading(true);

      const data = await getEvents();

      setEvents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(
        "Error fetching events:",
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message || "Failed to fetch events"
      );
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // LOAD EVENTS ON COMPONENT MOUNT
  // ============================================================

  useEffect(() => {
    fetchEvents();
  }, []);

  // ============================================================
  // HANDLE INPUT
  // ============================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ============================================================
  // RESET FORM
  // ============================================================

  const resetForm = () => {
    setFormData({
      title: "",
      type: "",
      description: "",
      date: "",
      time: "",
      location: "",
    });

    setEditingEvent(null);
  };

  // ============================================================
  // OPEN ADD EVENT MODAL
  // ============================================================

  const handleOpenAddEvent = () => {
    resetForm();
    setOpen(true);
  };

  // ============================================================
  // CLOSE MODAL
  // ============================================================

  const handleCloseModal = () => {
    if (saving) return;

    setOpen(false);
    resetForm();
  };

  // ============================================================
  // HANDLE CREATE / UPDATE
  // ============================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (
      !formData.title.trim() ||
      !formData.type.trim() ||
      !formData.description.trim() ||
      !formData.date ||
      !formData.time ||
      !formData.location.trim()
    ) {
      toast.error("Please complete all fields");
      return;
    }

    try {
      setSaving(true);

      // ----------------------------------------------------------
      // Convert date + time into ISO date
      // ----------------------------------------------------------

      const dateTime = new Date(
        `${formData.date}T${formData.time}`
      );

      // Make sure the date is valid
      if (Number.isNaN(dateTime.getTime())) {
        toast.error("Invalid event date or time");
        return;
      }

      const eventDateTime = dateTime.toISOString();

      // ----------------------------------------------------------
      // API PAYLOAD
      // ----------------------------------------------------------

      const payload = {
        title: formData.title.trim(),
        type: formData.type.trim(),
        description: formData.description.trim(),
        location: formData.location.trim(),
        date: eventDateTime,
      };

      console.log("Event payload:", payload);

      // ==========================================================
      // UPDATE EXISTING EVENT
      // ==========================================================

      if (editingEvent) {
        const updatedEvent = await updateEvent(
          editingEvent.id,
          payload
        );

        setEvents((prev) =>
          prev.map((event) =>
            event.id === editingEvent.id
              ? updatedEvent
              : event
          )
        );

        toast.success("Event updated successfully");
      }

      // ==========================================================
      // CREATE NEW EVENT
      // ==========================================================

      else {
        const newEvent = await createEvent(payload);

        setEvents((prev) => [...prev, newEvent]);

        toast.success("Event added successfully");
      }

      // Close modal
      setOpen(false);

      // Reset form
      resetForm();
    } catch (error) {
      console.error(
        "Error saving event:",
        error.response?.data || error.message
      );

      // Show backend error if available
      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.response?.data?.detail;

      toast.error(
        backendMessage || "Failed to save event"
      );
    } finally {
      setSaving(false);
    }
  };

  // ============================================================
  // HANDLE DELETE
  // ============================================================

  const handleDelete = async (id) => {
    try {
      await deleteEvent(id);

      setEvents((prev) =>
        prev.filter((event) => event.id !== id)
      );

      toast.success("Event deleted successfully");
    } catch (error) {
      console.error(
        "Error deleting event:",
        error.response?.data || error.message
      );

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.response?.data?.detail;

      toast.error(
        backendMessage || "Failed to delete event"
      );
    }
  };

  // ============================================================
  // HANDLE EDIT
  // ============================================================

  const handleEdit = (event) => {
    try {
      const eventDate = new Date(event.date);

      if (Number.isNaN(eventDate.getTime())) {
        toast.error("This event has an invalid date");
        return;
      }

      setFormData({
        title: event.title || "",
        type: event.type || "",
        description: event.description || "",
        location: event.location || "",

        date: eventDate.toISOString().split("T")[0],

        time: eventDate
          .toTimeString()
          .slice(0, 5),
      });

      setEditingEvent(event);
      setOpen(true);
    } catch (error) {
      console.error("Error preparing event for edit:", error);

      toast.error("Unable to edit this event");
    }
  };

  // ============================================================
  // RENDER
  // ============================================================

  return (
    <Box sx={{ p: 2 }}>
      {/* EVENT STATISTICS */}

      <EventStatsSection
        onAddEventClick={handleOpenAddEvent}
      />

      {/* EVENT LIST */}

      <EventListSection
        events={events}
        onEdit={handleEdit}
        onDelete={handleDelete}
        loading={loading}
      />

      {/* ========================================================
          ADD / EDIT EVENT MODAL
      ======================================================== */}

      <Modal
        open={open}
        onClose={handleCloseModal}
      >
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",

            bgcolor: "#fff",

            p: 4,

            borderRadius: "12px",

            boxShadow: 24,

            width: 380,

            maxWidth: "calc(100vw - 32px)",
          }}
        >
          {/* TITLE */}

          <Typography
            variant="subtitle1"
            sx={{
              mb: 2,
              fontWeight: 600,
            }}
          >
            {editingEvent
              ? "Edit Event"
              : "Add New Event"}
          </Typography>

          {/* EVENT TITLE */}

          <TextField
            label="Event Title"
            name="title"
            fullWidth
            value={formData.title}
            onChange={handleChange}
            disabled={saving}
            sx={{ mb: 2 }}
          />

          {/* EVENT TYPE */}

          <TextField
            label="Event Type"
            name="type"
            fullWidth
            value={formData.type}
            onChange={handleChange}
            disabled={saving}
            sx={{ mb: 2 }}
          />

          {/* EVENT DESCRIPTION */}

          <TextField
            label="Event Description"
            name="description"
            fullWidth
            multiline
            minRows={3}
            value={formData.description}
            onChange={handleChange}
            disabled={saving}
            sx={{ mb: 2 }}
          />

          {/* DATE + TIME */}

          <Grid
            container
            spacing={2}
            sx={{ mb: 2 }}
          >
            <Grid item xs={6}>
              <TextField
                label="Date"
                name="date"
                type="date"
                fullWidth
                InputLabelProps={{
                  shrink: true,
                }}
                value={formData.date}
                onChange={handleChange}
                disabled={saving}
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                label="Time"
                name="time"
                type="time"
                fullWidth
                InputLabelProps={{
                  shrink: true,
                }}
                value={formData.time}
                onChange={handleChange}
                disabled={saving}
              />
            </Grid>
          </Grid>

          {/* LOCATION */}

          <TextField
            label="Location"
            name="location"
            fullWidth
            value={formData.location}
            onChange={handleChange}
            disabled={saving}
            sx={{ mb: 3 }}
          />

          {/* SUBMIT BUTTON */}

          <Button
            type="submit"
            fullWidth
            disabled={saving}
            sx={{
              backgroundColor: "#B71C1C",
              color: "#fff",
              borderRadius: "12px",
              textTransform: "none",
              py: 1.5,

              "&:hover": {
                backgroundColor: "#9A1212",
              },

              "&:disabled": {
                backgroundColor: "#d88a8a",
                color: "#fff",
              },
            }}
          >
            {saving ? (
              <CircularProgress
                size={24}
                sx={{ color: "#fff" }}
              />
            ) : editingEvent ? (
              "Update Event"
            ) : (
              "Add Event"
            )}
          </Button>
        </Box>
      </Modal>
    </Box>
  );
}






// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Box,
//   Modal,
//   Typography,
//   TextField,
//   Button,
//   Grid,
//   CircularProgress,
// } from "@mui/material";
// import { toast } from "react-toastify";
// import EventStatsSection from "../../components/admin/eventManager/EventStatsSection";
// import EventListSection from "../../components/admin/eventManager/EventListSection";

// export default function EventManager() {
//   const [open, setOpen] = useState(false);
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [editingEvent, setEditingEvent] = useState(null);
//   const [formData, setFormData] = useState({
//     title: "",
//     type: "",
//     description: "",
//     date: "",
//     time: "",
//     location: "",
//   });

//   // const API_BASE_URL = "https://vocal-fusion.onrender.com";
//   const API_BASE_URL = "https://vocal-fusion-api-68882690958.africa-south1.run.app";

//   /** Fetch all events */
//   const fetchEvents = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get(`${API_BASE_URL}/events`);
//       setEvents(response.data || []);
//     } catch (error) {
//       console.error("Error fetching events:", error);
//       toast.error("Failed to fetch events");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchEvents();
//   }, []);

//   /** Handle input */
//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   /** Handle add or update */
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSaving(true);
//     const eventDateTime = new Date(`${formData.date}T${formData.time}`).toISOString();

//     const payload = {
//       title: formData.title,
//       type: formData.type,
//       description: formData.description,
//       location: formData.location,
//       date: eventDateTime,
//     };

//     try {
//       if (editingEvent) {
//         const response = await axios.put(
//           `${API_BASE_URL}/events/${editingEvent.id}`,
//           payload
//         );
//         setEvents((prev) =>
//           prev.map((ev) => (ev.id === editingEvent.id ? response.data : ev))
//         );
//         toast.success("Event updated successfully");
//       } else {
//         const response = await axios.post(`${API_BASE_URL}/events`, payload);
//         setEvents((prev) => [...prev, response.data]);
//         toast.success("Event added successfully");
//       }

//       setOpen(false);
//       setEditingEvent(null);
//       setFormData({ title: "", type: "", description: "", date: "", time: "", location: "" });
//     } catch (error) {
//       console.error("Error saving event:", error.response?.data || error.message);
//       toast.error(error.response?.data?.message || "Failed to save event");
//     } finally {
//       setSaving(false);
//     }
//   };

//   /** Handle delete */
//   const handleDelete = async (id) => {
//   try {
//     await axios.delete(`${API_BASE_URL}/events/${id}`);

//     setEvents((prev) => prev.filter((ev) => ev.id !== id));
//     toast.success("Event deleted successfully");
//   } catch (error) {
//     console.error("Error deleting event:", error);
//     toast.error("Failed to delete event");
//   }
// };

//   /** Handle edit */
//   const handleEdit = (event) => {
//     const eventDate = new Date(event.date);
//     setFormData({
//       title: event.title,
//       type: event.type,
//       description: event.description,
//       location: event.location,
//       date: eventDate.toISOString().split("T")[0],
//       time: eventDate.toTimeString().slice(0, 5),
//     });
//     setEditingEvent(event);
//     setOpen(true);
//   };

//   return (
//     <Box sx={{ p: 2 }}>
//       <EventStatsSection onAddEventClick={() => setOpen(true)} />

//       <EventListSection
//         events={events}
//         onEdit={handleEdit}
//         onDelete={handleDelete}
//         loading={loading}
//       />

//       {/* Add/Edit Event Modal */}
//       <Modal open={open} onClose={() => setOpen(false)}>
//         <Box
//           component="form"
//           onSubmit={handleSubmit}
//           sx={{
//             position: "absolute",
//             top: "50%",
//             left: "50%",
//             transform: "translate(-50%, -50%)",
//             bgcolor: "#fff",
//             p: 4,
//             borderRadius: "12px",
//             boxShadow: 24,
//             width: 380,
//           }}
//         >
//           <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
//             {editingEvent ? "Edit Event" : "Add New Event"}
//           </Typography>

//           <TextField
//             label="Event Title"
//             name="title"
//             fullWidth
//             value={formData.title}
//             onChange={handleChange}
//             sx={{ mb: 2 }}
//           />
//           <TextField
//             label="Event Type"
//             name="type"
//             fullWidth
//             value={formData.type}
//             onChange={handleChange}
//             sx={{ mb: 2 }}
//           />
//           <TextField
//             label="Event Description"
//             name="description"
//             fullWidth
//             value={formData.description}
//             onChange={handleChange}
//             sx={{ mb: 2 }}
//           />

//           <Grid container spacing={2} sx={{ mb: 2 }}>
//             <Grid item xs={6}>
//               <TextField
//                 label="Date"
//                 name="date"
//                 type="date"
//                 fullWidth
//                 InputLabelProps={{ shrink: true }}
//                 value={formData.date}
//                 onChange={handleChange}
//               />
//             </Grid>
//             <Grid item xs={6}>
//               <TextField
//                 label="Time"
//                 name="time"
//                 type="time"
//                 fullWidth
//                 InputLabelProps={{ shrink: true }}
//                 value={formData.time}
//                 onChange={handleChange}
//               />
//             </Grid>
//           </Grid>

//           <TextField
//             label="Location"
//             name="location"
//             fullWidth
//             value={formData.location}
//             onChange={handleChange}
//             sx={{ mb: 3 }}
//           />

//           <Button
//             type="submit"
//             fullWidth
//             disabled={saving}
//             sx={{
//               backgroundColor: "#B71C1C",
//               color: "#fff",
//               borderRadius: "12px",
//               textTransform: "none",
//               py: 1.5,
//               "&:hover": { backgroundColor: "#9A1212" },
//             }}
//           >
//             {saving ? (
//               <CircularProgress size={24} sx={{ color: "#fff" }} />
//             ) : editingEvent ? (
//               "Update Event"
//             ) : (
//               "Add Event"
//             )}
//           </Button>
//         </Box>
//       </Modal>
//     </Box>
//   );
// }
