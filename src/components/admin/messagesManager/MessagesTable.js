// MessagesTable.js
import React, { useMemo, useState } from "react";
import {
  Typography,
  Stack,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Dialog,
  TextField,
  Card,
  CardContent,
  CircularProgress,
  Box,
  Chip,
} from "@mui/material";
import {
  Edit,
  Delete,
  Visibility,
  Close,
} from "@mui/icons-material";

export default function MessagesTable({
  messages,
  loading,
  onMarkAsRead,
  onDelete,
}) {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [selectedMsg, setSelectedMsg] = useState(null);

  // Filter messages properly
  const filteredMessages = useMemo(() => {
    if (filter === "All") return messages;

    return messages.filter(
      (msg) =>
        msg.status?.toLowerCase() === filter.toLowerCase()
    );
  }, [messages, filter]);

  // Filter counts
  const counts = {
    All: messages.length,
    Unread: messages.filter(
      (msg) => msg.status?.toLowerCase() === "unread"
    ).length,
    Read: messages.filter(
      (msg) => msg.status?.toLowerCase() === "read"
    ).length,
    Replied: messages.filter(
      (msg) => msg.status?.toLowerCase() === "replied"
    ).length,
  };

  const handleView = async (msg) => {
    // Update selected message immediately in UI
    let updatedMessage = msg;

    // Change unread -> read
    if (msg.status?.toLowerCase() === "unread") {
      updatedMessage = {
        ...msg,
        status: "read",
      };

      // Update parent/backend
      if (onMarkAsRead) {
        await onMarkAsRead(msg.id);
      }
    }

    setSelectedMsg(updatedMessage);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedMsg(null);
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "unread":
        return "error";
      case "read":
        return "success";
      case "replied":
        return "primary";
      default:
        return "default";
    }
  };

  return (
    <>
      <Card sx={{ borderRadius: 3, overflow: "hidden" }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Message Center
          </Typography>

          {/* Filters */}
          <Stack
            direction="row"
            spacing={1}
            sx={{ mb: 2, flexWrap: "wrap" }}
          >
            {["All", "Unread", "Read", "Replied"].map((type) => (
              <Button
                key={type}
                size="small"
                variant={
                  filter === type ? "contained" : "outlined"
                }
                color="error"
                onClick={() => setFilter(type)}
                sx={{
                  borderRadius: 5,
                  textTransform: "none",
                  fontSize: 13,
                  px: 2,
                }}
              >
                {type} ({counts[type]})
              </Button>
            ))}
          </Stack>

          <Table>
            <TableHead sx={{ backgroundColor: "#fde0e0" }}>
              <TableRow>
                <TableCell>Sender Name</TableCell>
                <TableCell>Email Address</TableCell>
                <TableCell>Subject</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    align="center"
                    sx={{ py: 4 }}
                  >
                    <CircularProgress
                      color="error"
                      size={28}
                    />

                    <Typography
                      variant="body2"
                      sx={{ mt: 1, color: "#777" }}
                    >
                      <em>Loading messages...</em>                      
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : filteredMessages.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    align="center"
                    sx={{ py: 4 }}
                  >
                    <Typography>
                      No {filter !== "All" ? filter : ""} messages
                      found.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                filteredMessages.map((msg) => (
                  <TableRow
                    key={msg.id}
                    sx={{
                      backgroundColor:
                        msg.status?.toLowerCase() ===
                        "unread"
                          ? "#fff3f3"
                          : "inherit",
                    }}
                  >
                    <TableCell>
                      {msg.sender_name}
                    </TableCell>

                    <TableCell>{msg.email}</TableCell>

                    <TableCell>{msg.subject}</TableCell>

                    <TableCell>
                      {new Date(
                        msg.created_at
                      ).toLocaleDateString()}
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={msg.status}
                        size="small"
                        color={getStatusColor(msg.status)}
                      />
                    </TableCell>

                    <TableCell>
                      <Visibility
                        fontSize="small"
                        sx={{
                          color: "#350830",
                          mr: 1,
                          cursor: "pointer",
                        }}
                        onClick={() => handleView(msg)}
                      />

                      <Edit
                        fontSize="small"
                        sx={{
                          color: "#350830",
                          mr: 1,
                          cursor: "pointer",
                        }}
                      />

                      <Delete
                        fontSize="small"
                        sx={{
                          color: "#350830",
                          cursor: "pointer",
                        }}
                        onClick={() => onDelete(msg.id)}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Message Detail Modal */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="xs"
        fullWidth
      >
        {selectedMsg && (
          <Box
            sx={{
              bgcolor: "#fff",
              p: 2.5,
              borderRadius: 3,
            }}
          >
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              mb={2}
            >
              <Typography fontWeight="bold">
                Message Details
              </Typography>

              <Close
                onClick={handleClose}
                sx={{ cursor: "pointer" }}
              />
            </Stack>

            <Stack spacing={2}>
              <TextField
                label="Full Name"
                value={selectedMsg.sender_name}
                fullWidth
                InputProps={{ readOnly: true }}
              />

              <TextField
                label="Email Address"
                value={selectedMsg.email}
                fullWidth
                InputProps={{ readOnly: true }}
              />

              <TextField
                label="Phone Number"
                value={selectedMsg.phone || "Nil"}
                fullWidth
                InputProps={{ readOnly: true }}
              />

              <TextField
                label="School/Organization Name"
                value={
                  selectedMsg.school?.name || "—"
                }
                fullWidth
                InputProps={{ readOnly: true }}
              />

              <TextField
                label="Message"
                value={selectedMsg.content}
                fullWidth
                multiline
                minRows={4}
                InputProps={{ readOnly: true }}
              />

              {/* Reply Button */}
              <Button
                fullWidth
                sx={{
                  mt: 2,
                  bgcolor: "#b71c1c",
                  color: "#fff",
                  borderRadius: 3,
                  py: 1.2,
                  textTransform: "none",
                  "&:hover": {
                    bgcolor: "#9a1212",
                  },
                }}
              >
                Reply
              </Button>
            </Stack>
          </Box>
        )}
      </Dialog>
    </>
  );
}








// // MessagesTable.js
// import React, { useState } from "react";
// import {
//   Typography,
//   Stack,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableRow,
//   Dialog,
//   TextField,
//   Card,
//   CardContent,
//   CircularProgress,
//   Box,
// } from "@mui/material";
// import { Edit, Delete, Visibility, Close } from "@mui/icons-material";

// export default function MessagesTable({
//   messages,
//   loading,
//   onMarkAsRead,
//   onDelete,
// }) {
//   const [filter, setFilter] = useState("All");
//   const [open, setOpen] = useState(false);
//   const [selectedMsg, setSelectedMsg] = useState(null);

//   const filteredMessages =
//     filter === "All"
//       ? messages
//       : messages.filter((msg) => msg.status === filter);

//   const handleView = (msg) => {
//     setSelectedMsg(msg);
//     setOpen(true);

//     if (msg.status !== "Read") {
//       onMarkAsRead(msg.id);
//     }
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedMsg(null);
//   };

//   return (
//     <>
//       <Card sx={{ borderRadius: 3, overflow: "hidden" }}>
//         <CardContent>
//           <Typography variant="h6" fontWeight="bold" gutterBottom>
//             Message Center
//           </Typography>

//           {/* Filters */}
//           <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
//             {["All", "Unread", "Read", "Replied"].map((type) => (
//               <Button
//                 key={type}
//                 size="small"
//                 variant={filter === type ? "contained" : "outlined"}
//                 color="error"
//                 onClick={() => setFilter(type)}
//                 sx={{ borderRadius: 5, textTransform: "none", fontSize: 13, px: 2 }}
//               >
//                 {type}
//               </Button>
//             ))}
//           </Stack>

//           <Table>
//             <TableHead sx={{ backgroundColor: "#fde0e0" }}>
//               <TableRow>
//                 <TableCell>Sender Name</TableCell>
//                 <TableCell>Email Address</TableCell>
//                 <TableCell>Subject</TableCell>
//                 <TableCell>Date</TableCell>
//                 <TableCell>Status</TableCell>
//                 <TableCell>Actions</TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {loading ? (
//                 <TableRow>
//                   <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
//                     <CircularProgress color="error" size={28} />
//                     <Typography variant="body2" sx={{ mt: 1, color: "#777" }}>
//                       Loading messages...
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               ) : filteredMessages.length === 0 ? (
//                 <TableRow>
//                   <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
//                     <Typography>No messages found.</Typography>
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 filteredMessages.map((msg) => (
//                   <TableRow
//                     key={msg.id}
//                     sx={{
//                       backgroundColor:
//                         msg.status === "Unread" ? "#fff3f3" : "inherit",
//                     }}
//                   >
//                     <TableCell>{msg.sender_name}</TableCell>
//                     <TableCell>{msg.email}</TableCell>
//                     <TableCell>{msg.subject}</TableCell>
//                     <TableCell>
//                       {new Date(msg.created_at).toLocaleDateString()}
//                     </TableCell>
//                     <TableCell>{msg.status}</TableCell>
//                     <TableCell>
//                       <Visibility
//                         fontSize="small"
//                         sx={{ color: "#350830", mr: 1, cursor: "pointer" }}
//                         onClick={() => handleView(msg)}
//                       />
//                       <Edit fontSize="small" sx={{ color: "#350830", mr: 1 }} />
//                       <Delete
//                         fontSize="small"
//                         sx={{ color: "#350830", cursor: "pointer" }}
//                         onClick={() => onDelete(msg.id)}
//                       />
//                     </TableCell>
//                   </TableRow>
//                 ))
//               )}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>

//       {/* Message Detail Modal */}
//       <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
//           {selectedMsg && (
//             <Box
//               sx={{
//                 bgcolor: "#fff",
//                 p: 2.5,
//                 borderRadius: 3,
//               }}
//             >
//               <Stack
//                 direction="row"
//                 justifyContent="space-between"
//                 alignItems="center"
//                 mb={2}
//               >
//                 <Typography fontWeight="bold">Message Details</Typography>
//                 <Close onClick={handleClose} sx={{ cursor: "pointer" }} />
//               </Stack>

//               <Stack spacing={2}>
//                 <TextField
//                   label="Full Name"
//                   value={selectedMsg.sender_name}
//                   fullWidth
//                   InputProps={{ readOnly: true }}
//                 />
//                 <TextField
//                   label="Email Address"
//                   value={selectedMsg.email}
//                   fullWidth
//                   InputProps={{ readOnly: true }}
//                 />
//                 <TextField
//                   label="Phone Number"
//                   value={selectedMsg.phone || "Nil"}
//                   fullWidth
//                   InputProps={{ readOnly: true }}
//                 />
//                 <TextField
//                   label="School/Organization Name"
//                   value={selectedMsg.school?.name || "—"}
//                   fullWidth
//                   InputProps={{ readOnly: true }}
//                 />
//                 <TextField
//                   label="Message"
//                   value={selectedMsg.content}
//                   fullWidth
//                   multiline
//                   minRows={4}
//                   InputProps={{ readOnly: true }}
//                 />

//                 {/* Reply Button */}
//                 <Button
//                   fullWidth
//                   sx={{
//                     mt: 2,
//                     bgcolor: "#b71c1c",
//                     color: "#fff",
//                     borderRadius: 3,
//                     py: 1.2,
//                     textTransform: "none",
//                     "&:hover": { bgcolor: "#9a1212" },
//                   }}
//                 >
//                   Reply
//                 </Button>
//               </Stack>
//             </Box>
//           )}
//       </Dialog>
//     </>
//   );
// }






// import React, { useState } from "react";
// import {
//   Typography,
//   Stack,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableRow,
//   Dialog,
//   DialogContent,
//   TextField,
//   Card,
//   CardContent,
//   CircularProgress,
// } from "@mui/material";
// import { Edit, Delete, Visibility, Close } from "@mui/icons-material";

// export default function MessagesTable({ messages, loading, onMarkAsRead }) {
//   const [filter, setFilter] = useState("All");
//   const [open, setOpen] = useState(false);
//   const [selectedMsg, setSelectedMsg] = useState(null);

//   const filteredMessages =
//     filter === "All"
//       ? messages
//       : messages.filter((msg) => msg.status === filter);

//   const handleView = (msg) => {
//     setSelectedMsg(msg);
//     setOpen(true);

//     // Mark as Read when opened
//     if (msg.status !== "Read") {
//       onMarkAsRead(msg.id);
//     }
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedMsg(null);
//   };

//   return (
//     <>
//       <Card sx={{ borderRadius: 3, overflow: "hidden" }}>
//         <CardContent>
//           <Typography variant="h6" fontWeight="bold" gutterBottom>
//             Message Center
//           </Typography>

//           {/* Filters */}
//           <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
//             {["All", "Unread", "Read", "Replied"].map((type) => (
//               <Button
//                 key={type}
//                 size="small"
//                 variant={filter === type ? "contained" : "outlined"}
//                 color="error"
//                 onClick={() => setFilter(type)}
//                 sx={{
//                   borderRadius: 5,
//                   textTransform: "none",
//                   fontSize: 13,
//                   px: 2,
//                 }}
//               >
//                 {type}
//               </Button>
//             ))}
//           </Stack>

//           <Table>
//             <TableHead sx={{ backgroundColor: "#fde0e0" }}>
//               <TableRow>
//                 <TableCell>Sender Name</TableCell>
//                 <TableCell>Email Address</TableCell>
//                 <TableCell>Subject</TableCell>
//                 <TableCell>Date</TableCell>
//                 <TableCell>Status</TableCell>
//                 <TableCell>Actions</TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {loading ? (
//                 <TableRow>
//                   <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
//                     <CircularProgress color="error" size={28} />
//                     <Typography variant="body2" sx={{ mt: 1, color: "#777" }}>
//                       Loading messages...
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               ) : filteredMessages.length === 0 ? (
//                 <TableRow>
//                   <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
//                     <Typography>No messages found.</Typography>
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 filteredMessages.map((msg) => (
//                   <TableRow
//                     key={msg.id}
//                     sx={{
//                       backgroundColor:
//                         msg.status === "Unread" ? "#fff3f3" : "inherit",
//                     }}
//                   >
//                     <TableCell>{msg.sender_name}</TableCell>
//                     <TableCell>{msg.email}</TableCell>
//                     <TableCell>{msg.subject}</TableCell>
//                     <TableCell>
//                       {new Date(msg.created_at).toLocaleDateString()}
//                     </TableCell>
//                     <TableCell>{msg.status}</TableCell>
//                     <TableCell>
//                       <Visibility
//                         fontSize="small"
//                         sx={{ color: "#350830", mr: 1, cursor: "pointer" }}
//                         onClick={() => handleView(msg)}
//                       />
//                       <Edit
//                         fontSize="small"
//                         sx={{ color: "#350830", mr: 1 }}
//                       />
//                       <Delete fontSize="small" sx={{ color: "#350830" }} />
//                     </TableCell>
//                   </TableRow>
//                 ))
//               )}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>

//       {/* Message Detail Modal */}
//       <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
//         <DialogContent sx={{ p: 3, bgcolor: "#fffaf9" }}>
//           <Stack
//             direction="row"
//             justifyContent="space-between"
//             alignItems="center"
//             mb={1}
//           >
//             <Typography variant="h6" fontWeight="bold">
//               Message Details
//             </Typography>
//             <Close onClick={handleClose} sx={{ cursor: "pointer" }} />
//           </Stack>

//           {selectedMsg && (
//             <Stack spacing={2}>
//               <TextField
//                 label="Full Name"
//                 value={selectedMsg.sender_name}
//                 fullWidth
//                 InputProps={{ readOnly: true }}
//               />
//               <TextField
//                 label="Email"
//                 value={selectedMsg.email}
//                 fullWidth
//                 InputProps={{ readOnly: true }}
//               />
//               <TextField
//                 label="Phone"
//                 value={selectedMsg.phone || "—"}
//                 fullWidth
//                 InputProps={{ readOnly: true }}
//               />
//               <TextField
//                 label="Message"
//                 value={selectedMsg.content}
//                 fullWidth
//                 multiline
//                 minRows={3}
//                 InputProps={{ readOnly: true }}
//               />
//             </Stack>
//           )}
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }






// import React, { useState } from "react";
// import {
//   Typography,
//   Stack,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableRow,
//   Dialog,
//   DialogContent,
//   TextField,
//   Card,
//   CardContent,
//   CircularProgress,
// } from "@mui/material";
// import { Edit, Delete, Visibility, Close } from "@mui/icons-material";

// export default function MessagesTable({ messages, loading, onMarkAsRead }) {
//   const [filter, setFilter] = useState("All");
//   const [open, setOpen] = useState(false);
//   const [selectedMsg, setSelectedMsg] = useState(null);

//   const filteredMessages =
//     filter === "All"
//       ? messages
//       : messages.filter((msg) => msg.status === filter);

//   const handleView = (msg) => {
//     setSelectedMsg(msg);
//     setOpen(true);

//     // Mark as Read when opened
//     if (msg.status !== "Read") {
//       onMarkAsRead(msg.id);
//     }
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedMsg(null);
//   };

//   return (
//     <>
//       <Card sx={{ borderRadius: 3, overflow: "hidden" }}>
//         <CardContent>
//           <Typography variant="h6" fontWeight="bold" gutterBottom>
//             Message Center
//           </Typography>

//           {/* Filters */}
//           <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
//             {["All", "Unread", "Read", "Replied"].map((type) => (
//               <Button
//                 key={type}
//                 size="small"
//                 variant={filter === type ? "contained" : "outlined"}
//                 color="error"
//                 onClick={() => setFilter(type)}
//                 sx={{
//                   borderRadius: 5,
//                   textTransform: "none",
//                   fontSize: 13,
//                   px: 2,
//                 }}
//               >
//                 {type}
//               </Button>
//             ))}
//           </Stack>

//           <Table>
//             <TableHead sx={{ backgroundColor: "#fde0e0" }}>
//               <TableRow>
//                 <TableCell>Sender Name</TableCell>
//                 <TableCell>Email Address</TableCell>
//                 <TableCell>Subject</TableCell>
//                 <TableCell>Date</TableCell>
//                 <TableCell>Status</TableCell>
//                 <TableCell>Actions</TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {loading ? (
//                 <TableRow>
//                   <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
//                     <CircularProgress color="error" size={28} />
//                     <Typography variant="body2" sx={{ mt: 1, color: "#777" }}>
//                       Loading messages...
//                     </Typography>
//                   </TableCell>
//                 </TableRow>
//               ) : filteredMessages.length === 0 ? (
//                 <TableRow>
//                   <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
//                     <Typography>No messages found.</Typography>
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 filteredMessages.map((msg) => (
//                   <TableRow
//                     key={msg.id}
//                     sx={{
//                       backgroundColor:
//                         msg.status === "Unread" ? "#fff3f3" : "inherit",
//                     }}
//                   >
//                     <TableCell>{msg.sender_name}</TableCell>
//                     <TableCell>{msg.email}</TableCell>
//                     <TableCell>{msg.subject}</TableCell>
//                     <TableCell>
//                       {new Date(msg.created_at).toLocaleDateString()}
//                     </TableCell>
//                     <TableCell>{msg.status}</TableCell>
//                     <TableCell>
//                       <Visibility
//                         fontSize="small"
//                         sx={{ color: "#350830", mr: 1, cursor: "pointer" }}
//                         onClick={() => handleView(msg)}
//                       />
//                       <Edit
//                         fontSize="small"
//                         sx={{ color: "#350830", mr: 1 }}
//                       />
//                       <Delete fontSize="small" sx={{ color: "#350830" }} />
//                     </TableCell>
//                   </TableRow>
//                 ))
//               )}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>

//       {/* Message Detail Modal */}
//       <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
//         <DialogContent sx={{ p: 3, bgcolor: "#fffaf9" }}>
//           <Stack
//             direction="row"
//             justifyContent="space-between"
//             alignItems="center"
//             mb={1}
//           >
//             <Typography variant="h6" fontWeight="bold">
//               Message Details
//             </Typography>
//             <Close onClick={handleClose} sx={{ cursor: "pointer" }} />
//           </Stack>

//           {selectedMsg && (
//             <Stack spacing={2}>
//               <TextField
//                 label="Full Name"
//                 value={selectedMsg.sender_name}
//                 fullWidth
//                 InputProps={{ readOnly: true }}
//               />
//               <TextField
//                 label="Email"
//                 value={selectedMsg.email}
//                 fullWidth
//                 InputProps={{ readOnly: true }}
//               />
//               <TextField
//                 label="Phone"
//                 value={selectedMsg.phone || "—"}
//                 fullWidth
//                 InputProps={{ readOnly: true }}
//               />
//               <TextField
//                 label="Message"
//                 value={selectedMsg.content}
//                 fullWidth
//                 multiline
//                 minRows={3}
//                 InputProps={{ readOnly: true }}
//               />
//             </Stack>
//           )}
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }







// import React, { useState } from "react";
// import {
//   Typography,
//   Stack,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableRow,
//   Dialog,
//   DialogContent,
//   TextField,
//   Card,
//   CardContent,
//   CircularProgress,
// } from "@mui/material";
// import { Edit, Delete, Visibility, Close } from "@mui/icons-material";

// export default function MessagesTable({ messages, loading }) {
//   const [filter, setFilter] = useState("All");
//   const [open, setOpen] = useState(false);
//   const [selectedMsg, setSelectedMsg] = useState(null);

//   const filteredMessages =
//     filter === "All"
//       ? messages
//       : messages.filter((msg) => msg.status === filter);

//   const handleView = (msg) => {
//     setSelectedMsg(msg);
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setSelectedMsg(null);
//   };

//   return (
//     <>
//       <Card sx={{ borderRadius: 3, overflow: "hidden" }}>
//         <CardContent>
//           <Typography variant="h6" fontWeight="bold" gutterBottom>
//             Message Center
//           </Typography>

//           {/* Filters */}
//           <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
//             {["All", "Unread", "Read", "Replied"].map((type) => (
//               <Button
//                 key={type}
//                 size="small"
//                 variant={filter === type ? "contained" : "outlined"}
//                 color="error"
//                 onClick={() => setFilter(type)}
//                 sx={{ borderRadius: 5, textTransform: "none", fontSize: 13, px: 2 }}
//               >
//                 {type}
//               </Button>
//             ))}
//           </Stack>

//           <Table>
//             <TableHead sx={{ backgroundColor: "#fde0e0" }}>
//                 <TableRow>
//                 <TableCell>Sender Name</TableCell>
//                 <TableCell>Email Address</TableCell>
//                 <TableCell>Subject</TableCell>
//                 <TableCell>Date</TableCell>
//                 <TableCell>Status</TableCell>
//                 <TableCell>Actions</TableCell>
//                 </TableRow>
//             </TableHead>

//             <TableBody>
//                 {loading ? (
//                 <TableRow>
//                     <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
//                     <CircularProgress color="error" size={28} />
//                     <Typography
//                         variant="body2"
//                         sx={{ mt: 1, color: "#777" }}
//                     >
//                         Loading messages...
//                     </Typography>
//                     </TableCell>
//                 </TableRow>
//                 ) : filteredMessages.length === 0 ? (
//                 <TableRow>
//                     <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
//                     <Typography>No messages found.</Typography>
//                     </TableCell>
//                 </TableRow>
//                 ) : (
//                 filteredMessages.map((msg) => (
//                     <TableRow key={msg.id}>
//                     <TableCell>{msg.sender_name}</TableCell>
//                     <TableCell>{msg.email}</TableCell>
//                     <TableCell>{msg.subject}</TableCell>
//                     <TableCell>
//                         {new Date(msg.created_at).toLocaleDateString()}
//                     </TableCell>
//                     <TableCell>{msg.status}</TableCell>
//                     <TableCell>
//                         <Visibility
//                         fontSize="small"
//                         sx={{ color: "#350830", mr: 1, cursor: "pointer" }}
//                         onClick={() => handleView(msg)}
//                         />
//                         <Edit fontSize="small" sx={{ color: "#350830", mr: 1 }} />
//                         <Delete fontSize="small" sx={{ color: "#350830" }} />
//                     </TableCell>
//                     </TableRow>
//                 ))
//                 )}
//             </TableBody>
//             </Table>
//         </CardContent>
//       </Card>

//       {/* Message Detail Modal */}
//       <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
//         <DialogContent sx={{ p: 3, bgcolor: "#fffaf9" }}>
//           <Stack
//             direction="row"
//             justifyContent="space-between"
//             alignItems="center"
//             mb={1}
//           >
//             <Typography variant="h6" fontWeight="bold">
//               Message Details
//             </Typography>
//             <Close onClick={handleClose} sx={{ cursor: "pointer" }} />
//           </Stack>

//           {selectedMsg && (
//             <Stack spacing={2}>
//               <TextField label="Full Name" value={selectedMsg.sender_name} fullWidth InputProps={{ readOnly: true }} />
//               <TextField label="Email" value={selectedMsg.email} fullWidth InputProps={{ readOnly: true }} />
//               <TextField label="Phone" value={selectedMsg.phone || "—"} fullWidth InputProps={{ readOnly: true }} />
//               <TextField
//                 label="Message"
//                 value={selectedMsg.content}
//                 fullWidth
//                 multiline
//                 minRows={3}
//                 InputProps={{ readOnly: true }}
//               />
//             </Stack>
//           )}
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }
