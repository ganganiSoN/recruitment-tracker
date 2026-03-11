import {
  Box,
  Button,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";

function RequirementForm({ onAdd }) {
  // define component state
  const [title, setTitle] = useState("");
  const [reqType, setReqType] = useState("technical");
  const [details, setDetails] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the page from refreshing

    // Bundle the data into a single object
    const requirementData = {
      title,
      type: reqType,
      details,
    };

    // 2. Send the data UP to App.jsx instead of console.log
    onAdd(requirementData);

    // Clear the form fields after submission
    setTitle("");
    setDetails("");
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: "auto", mt: 4 }}>
      <Typography
        variant="h5"
        component="h3"
        gutterBottom
        sx={{ fontWeight: "bold", color: "#1e293b" }}
      >
        Capture System Requirement
      </Typography>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 3, mt: 2 }}
      >
        <TextField
          label="Requirement Title"
          variant="outlined"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., User Authentication System"
          required
          fullWidth
        />
        <TextField
          select
          label="Requirement Type"
          value={reqType}
          onChange={(e) => setReqType(e.target.value)}
          fullWidth
        >
          <MenuItem value="technical">Technical</MenuItem>
          <MenuItem value="non-technical">Non-Technical / Business</MenuItem>
        </TextField>
        <TextField
          label="System Details & Logic"
          variant="outlined"
          multiline
          rows={5}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Describe the necessary flows, inputs, or expected architectural outputs..."
          required
          fullWidth
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          sx={{
            backgroundColor: "#2563eb",
            "&:hover": { backgroundColor: "#1d4ed8" },
          }}
        >
          Log Requirement
        </Button>
      </Box>
    </Paper>
  );
}

export default RequirementForm;
