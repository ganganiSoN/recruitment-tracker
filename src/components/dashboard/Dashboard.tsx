import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  Stack,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  MenuItem,
  DialogActions,
  Button,
} from "@mui/material";
import MermaidDiagram from "../mermaid-diagram/MermaidDiagram.tsx";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { useState } from "react";
import { Requirement } from "../../types/types.ts";

// Define the exact shape of the props
interface DashboardProps {
  requirements: Requirement[];
  onDelete: (id: string) => void;
  onEdit: (id: string, updatedData: Partial<Requirement>) => void;
}

function Dashboard({ requirements, onDelete, onEdit }: DashboardProps) {
  // State to control the Edit Modal
  const [editModalOpen, setEditModalOpen] = useState<boolean>(false);
  const [editingReq, setEditingReq] = useState<Requirement | null>(null);

  // Form state for the modal
  const [editTitle, setEditTitle] = useState<string>("");
  const [editType, setEditType] = useState<string>("technical");
  const [editDetails, setEditDetails] = useState<string>("");

  // Open the modal and pre-fill the data
  const handleOpenEdit = (req: Requirement) => {
    setEditingReq(req);
    setEditTitle(req.title);
    setEditType(req.type);
    setEditDetails(req.details);
    setEditModalOpen(true);
  };

  // Submit the changes
  const handleSaveEdit = () => {
    if (editingReq) {
      onEdit(editingReq._id, {
        title: editTitle,
        type: editType as any,
        details: editDetails,
      });
    }
    setEditModalOpen(false);
  };

  if (!requirements || requirements.length === 0) {
    return (
      <Typography variant="h6" align="center" sx={{ mt: 5, color: "#64748b" }}>
        No requirements logged yet. Add one above!
      </Typography>
    );
  }

  // Helper function to assign colors and icons based on the AI's risk assessment
  const getRiskStyles = (
    level: "Safe" | "Warning" | "Critical" | undefined,
  ) => {
    switch (level) {
      case "Critical":
        return { color: "error", icon: <ErrorOutlineIcon /> };
      case "Warning":
        return { color: "warning", icon: <WarningAmberIcon /> };
      case "Safe":
      default:
        return { color: "success", icon: <CheckCircleOutlineIcon /> };
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, mt: 4 }}>
      {requirements.map((req) => {
        const risk = getRiskStyles(req.riskLevel);

        return (
          <Card key={req._id} elevation={3} sx={{ borderRadius: 2 }}>
            <CardContent>
              {/* Header: Title and Badges */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  mb: 2,
                }}
              >
                <Typography
                  variant="h5"
                  sx={{ fontWeight: "bold", color: "#0f172a" }}
                >
                  {req.title}
                </Typography>

                <Stack direction="row" spacing={1}>
                  {/* Standard Type Badge */}
                  <Chip
                    label={req.type || "technical"}
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: "bold" }}
                  />
                  {/* NEW: AI Risk Level Badge */}
                  {req.riskLevel && (
                    <Chip
                      icon={risk.icon}
                      label={`${req.riskLevel} (Score: ${req.riskScore})`}
                      color={risk.color}
                      size="small"
                      sx={{ fontWeight: "bold" }}
                    />
                  )}
                </Stack>

                <IconButton
                  onClick={() => handleOpenEdit(req)}
                  color="primary"
                  size="small"
                  sx={{
                    backgroundColor: "#eff6ff",
                    "&:hover": { backgroundColor: "#dbeafe" },
                  }}
                >
                  <EditOutlinedIcon fontSize="small" />
                </IconButton>

                {/* The Delete Button */}
                <IconButton
                  onClick={() => onDelete(req._id)}
                  color="error"
                  size="small"
                  sx={{
                    backgroundColor: "#fee2e2",
                    "&:hover": { backgroundColor: "#fecaca" },
                  }}
                >
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              </Box>

              {/* Content Details */}
              <Typography
                variant="body1"
                sx={{ color: "#334155", whiteSpace: "pre-wrap", mb: 2 }}
              >
                {req.details}
              </Typography>

              {/* AI Architecture Diagram */}
              <MermaidDiagram chart={req.architectureFlow} />
            </CardContent>
          </Card>
        );
      })}

      {/* THE EDIT MODAL */}
      <Dialog
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{ fontWeight: "bold" }}>Edit Architecture</DialogTitle>
        <DialogContent
          sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}
        >
          <TextField
            label="Title"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            fullWidth
          />
          <TextField
            select
            label="Requirement Type"
            value={editType}
            onChange={(e) => setEditType(e.target.value)}
            fullWidth
          >
            <MenuItem value="technical">Technical</MenuItem>
            <MenuItem value="non-technical">Non-Technical</MenuItem>
          </TextField>
          <TextField
            label="Details"
            value={editDetails}
            onChange={(e) => setEditDetails(e.target.value)}
            multiline
            rows={4}
            fullWidth
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setEditModalOpen(false)} color="inherit">
            Cancel
          </Button>
          <Button onClick={handleSaveEdit} variant="contained" color="primary">
            Save & Re-run AI
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Dashboard;
