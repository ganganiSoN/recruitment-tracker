// src/components/Navbar.jsx
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

function Navbar({ onLogout }) {
  return (
    <AppBar
      position="static"
      elevation={1}
      sx={{
        backgroundColor: "#ffffff",
        color: "#1e293b",
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <Toolbar>
        {/* Navbar Brand */}
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, fontWeight: "bold", color: "#2563eb" }}
        >
          Tech Tracker
        </Typography>

        {/* Navbar Links & Logout Button */}
        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <Button
            href="#dashboard"
            sx={{
              color: "#64748b",
              textTransform: "none",
              fontWeight: 500,
              "&:hover": { color: "#2563eb" },
            }}
          >
            Dashboard
          </Button>

          <Button
            href="#new"
            sx={{
              color: "#64748b",
              textTransform: "none",
              fontWeight: 500,
              "&:hover": { color: "#2563eb" },
            }}
          >
            Add Requirement
          </Button>

          {/* Conditional Logout Button */}
          {onLogout && (
            <Button
              onClick={onLogout}
              variant="outlined"
              color="error"
              size="small"
              sx={{
                textTransform: "none",
                fontWeight: 600,
                borderWidth: "2px",
                ml: 1,
                "&:hover": { borderWidth: "2px" },
              }}
            >
              Logout
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
