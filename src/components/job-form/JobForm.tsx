import {
  Box,
  Button,
  CircularProgress,
  Grid,
  MenuItem,
  Paper,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { useState } from "react";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import api from "../../../api/axiosClient.ts";
import { Job } from "../../types/types.ts";

interface JobFormProps {
  onSubmit: (jobData: Partial<Job>) => void;
  onCancel: () => void;
  initialData?: Job | null;
}

function JobForm({ onSubmit, onCancel, initialData }: JobFormProps) {
  const [jobData, setJobData] = useState(
    initialData || {
      title: "",
      department: "Engineering",
      type: "Full-time",
      location: "",
      description: "",
    },
  );

  const [isGenerating, setIsGenerating] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setJobData({
      ...jobData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAIGenerate = async () => {
    if (!jobData.title || !jobData.department) {
      alert(
        "Please enter a Job Title and Location first so the AI has context!",
      );
      return;
    }

    setIsGenerating(true);

    try {
      const response = await api.post("/jobs/generate", jobData);

      // Instantly inject the generated text into the form!
      setJobData({ ...jobData, description: response.data.description });
    } catch (error) {
      console.error("AI Generation failed:", error);
      alert("Failed to generate description.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Pass the payload up to the parent component (HrSection)
    onSubmit(jobData);
  };

  return (
    <Paper
      elevation={3}
      sx={{ p: 4, borderRadius: 2, borderTop: "4px solid #10b981" }}
    >
      <Typography
        variant="h6"
        sx={{ mb: 3, fontWeight: "bold", color: "#0f172a" }}
      >
        {initialData ? "Edit Job Posting" : "Post a New Job Opening"}
      </Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Job Title"
              name="title"
              value={jobData.title}
              onChange={handleChange}
              required
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              select
              label="Department"
              name="department"
              value={jobData.department}
              onChange={handleChange}
              required
              fullWidth
            >
              <MenuItem value="Engineering">Engineering</MenuItem>
              <MenuItem value="Design">Design</MenuItem>
              <MenuItem value="Marketing">Marketing</MenuItem>
              <MenuItem value="Operations">Operations</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Location (or Remote)"
              name="location"
              value={jobData.location}
              onChange={handleChange}
              required
              fullWidth
            />
          </Grid>

          {initialData && (
            <Grid item xs={12}>
              <TextField
                select
                label="Status"
                name="status"
                value={jobData.status}
                onChange={handleChange}
                required
                fullWidth
              >
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Closed">Closed</MenuItem>
                <MenuItem value="Draft">Draft</MenuItem>
              </TextField>
            </Grid>
          )}

          {/* AI Generator Button inside the Description Grid */}

          <Grid item xs={12}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1,
              }}
            >
              <Typography variant="subtitle2" color="textSecondary">
                Job Description
              </Typography>
              <Tooltip title="AI will write this based on the Title, Dept, and Location">
                <Button
                  onClick={handleAIGenerate}
                  disabled={isGenerating}
                  startIcon={
                    isGenerating ? (
                      <CircularProgress size={16} />
                    ) : (
                      <AutoAwesomeIcon />
                    )
                  }
                  sx={{
                    color: "#8b5cf6",
                    textTransform: "none",
                    fontWeight: "bold",
                  }}
                >
                  {isGenerating ? "AI is thinking..." : "Auto-Generate with AI"}
                </Button>
              </Tooltip>
            </Box>
            <TextField
              name="description"
              value={jobData.description}
              onChange={handleChange}
              required
              fullWidth
              multiline
              rows={6}
              placeholder="Type manually or use the AI generator above..."
            />
          </Grid>
        </Grid>

        <Box
          sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 3 }}
        >
          <Button variant="outlined" color="inherit" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            sx={{
              backgroundColor: "#10b981",
              "&:hover": { backgroundColor: "#059669" },
            }}
          >
            {initialData ? "Save Changes" : "Publish Job"}
          </Button>
        </Box>
      </Box>
    </Paper>
  );
}

export default JobForm;
