// src/components/HrSection.jsx
import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Card,
  CardContent,
  Chip,
  Stack,
  CircularProgress,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import JobForm from "../job-form/JobForm.tsx";
import api from "../../../api/axiosClient.ts";
import { Job } from "../../types/types.ts";

function HrSection() {
  const [isPostingJob, setIsPostingJob] = useState<boolean>(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // 1. Fetch existing jobs when the HR page loads
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await api.get("/jobs");
        setJobs(response.data);
      } catch (error) {
        console.error("Failed to fetch jobs:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // 2. Send the new job to your modular Express backend
  const handleSaveJob = async (jobPayload: Partial<Job>) => {
    try {
      if (editingJob) {
        const response = await api.put(`/jobs/${editingJob._id}`, jobPayload);
        setJobs(
          jobs.map((j) => (j._id === editingJob._id ? response.data : j)),
        );
      } else {
        const response = await api.post("/jobs", jobPayload);
        // Add the newly created job to the top of our list instantly
        setJobs([response.data, ...jobs]);
      }
      closeForm();
      //   setIsPostingJob(false);
    } catch (error) {
      console.error("Failed to create job:", error);
      alert("Error posting job. Check console.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this job posting?"))
      return;

    try {
      await api.delete(`/job/${id}`);
      setJobs(jobs.filter((j) => j._id !== id));
    } catch (error) {
      console.error("Failed to delete job:", error);
    }
  };

  const handleOpenEdit = (job: Job) => {
    setEditingJob(job);
    setIsPostingJob(true);
  };

  const closeForm = () => {
    setEditingJob(null);
    setIsPostingJob(false);
  };

  return (
    <Box sx={{ mt: 2 }}>
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: "bold", color: "#0f172a" }}>
          HR Command Center
        </Typography>

        {!isPostingJob && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setIsPostingJob(true)}
            sx={{
              backgroundColor: "#10b981",
              "&:hover": { backgroundColor: "#059669" },
            }}
          >
            Post New Job
          </Button>
        )}
      </Box>

      {/* Main Content Area */}
      {isPostingJob ? (
        <JobForm
          onSubmit={handleSaveJob}
          onCancel={closeForm}
          initialData={editingJob}
        />
      ) : (
        <Box>
          {isLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
              <CircularProgress sx={{ color: "#10b981" }} />
            </Box>
          ) : jobs.length === 0 ? (
            <Paper
              elevation={1}
              sx={{
                p: 5,
                textAlign: "center",
                borderRadius: 2,
                border: "1px dashed #cbd5e1",
                backgroundColor: "transparent",
              }}
            >
              <Typography variant="h6" sx={{ color: "#64748b" }}>
                No active job postings.
              </Typography>
              <Typography variant="body2" sx={{ color: "#94a3b8", mt: 1 }}>
                Click "Post New Job" to start building your recruitment
                pipeline.
              </Typography>
            </Paper>
          ) : (
            // Render the list of jobs retrieved from MongoDB
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {jobs.map((job) => (
                <Card
                  key={job._id}
                  elevation={2}
                  sx={{ borderRadius: 2, borderLeft: "4px solid #10b981" }}
                >
                  <CardContent>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        mb: 1,
                      }}
                    >
                      <Typography
                        variant="h5"
                        sx={{ fontWeight: "bold", color: "#0f172a" }}
                      >
                        {job.title}
                      </Typography>

                      {/* ACTION BUTTONS (Edit / Delete) */}
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Chip
                          label={job.status}
                          color={
                            job.status === "Active" ? "success" : "default"
                          }
                          size="small"
                          sx={{ fontWeight: "bold", mr: 2 }}
                        />
                        <IconButton
                          onClick={() => handleOpenEdit(job)}
                          color="primary"
                          size="small"
                          sx={{ backgroundColor: "#eff6ff" }}
                        >
                          <EditOutlinedIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          onClick={() => handleDelete(job._id)}
                          color="error"
                          size="small"
                          sx={{ backgroundColor: "#fee2e2" }}
                        >
                          <DeleteOutlineIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>

                    <Stack
                      direction="row"
                      spacing={2}
                      sx={{ mb: 2, color: "#64748b" }}
                    >
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                      >
                        <WorkOutlineIcon fontSize="small" />
                        <Typography variant="body2">
                          {job.department} • {job.type}
                        </Typography>
                      </Box>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                      >
                        <LocationOnOutlinedIcon fontSize="small" />
                        <Typography variant="body2">{job.location}</Typography>
                      </Box>
                    </Stack>

                    <Typography
                      variant="body1"
                      sx={{ color: "#334155", whiteSpace: "pre-wrap" }}
                    >
                      {job.description}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
}

export default HrSection;
