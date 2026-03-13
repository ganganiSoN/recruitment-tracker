import {
  Alert,
  Box,
  Button,
  CircularProgress,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Requirement } from "../../types/types";

// Define exactly what props this component accepts
interface RequirementFormProps {
  onAdd: (newReq: Partial<Requirement>) => Promise<void>;
}

function RequirementForm({ onAdd }: RequirementFormProps) {
  // define component state
  const [title, setTitle] = useState<string>("");
  const [reqType, setReqType] = useState<string>("technical");
  const [details, setDetails] = useState<string>("");

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevents the page from refreshing
    if (!title || !details) return;

    // Bundle the data into a single object
    const requirementData = {
      title,
      type: reqType,
      details,
    } as Partial<Requirement>;

    setIsSubmitting(true);

    try {
      // 2. Send the data UP to App.jsx instead of console.log
      await onAdd(requirementData);

      // Clear the form fields after submission
      setTitle("");
      setDetails("");
      setReqType("technical");
      setIsSubmitting(false);

      navigate("/");
    } catch (error: any) {
      // alert(
      //   "Failed to save the requirement. Please check your inputs and try again.",
      // );
      console.error("Submission failed:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to save requirement.";

      setErrorMessage(backendMessage);
    } finally {
      setIsSubmitting(false);
    }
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
      {errorMessage && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 1 }}>
          {errorMessage}
        </Alert>
      )}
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
          {isSubmitting ? (
            <CircularProgress size={26} color="inherit" />
          ) : (
            "Generate Architecture & Save"
          )}
        </Button>
      </Box>
    </Paper>
  );
}

export default RequirementForm;
