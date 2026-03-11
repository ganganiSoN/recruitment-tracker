import {
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
} from "@mui/material";

function Dashboard({ requirements }) {
  if (requirements.length === 0) {
    return (
      <Typography
        variant="h6"
        align="center"
        sx={{ mt: 8, color: "text.secondary" }}
      >
        No requirements logged yet. Add one above to get started.
      </Typography>
    );
  }

  return (
    <Box sx={{ mt: 6 }}>
      <Typography
        variant="h5"
        sx={{ mb: 3, fontWeight: "bold", color: "#1e293b" }}
      >
        System Architecture Queue
      </Typography>

      <Grid container spacing={3}>
        {requirements.map((req, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              elevation={2}
              sx={{ height: "100%", display: "flex", flexDirection: "column" }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    mb: 2,
                  }}
                >
                  <Typography
                    variant="h6"
                    component="h4"
                    sx={{ fontWeight: 600 }}
                  >
                    {req.title}
                  </Typography>
                  <Chip
                    label={req.type}
                    size="small"
                    color={req.type === "technical" ? "primary" : "warning"}
                    variant="outlined"
                  />
                </Box>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ lineHeight: 1.6 }}
                >
                  {req.details}
                </Typography>
              </CardContent>
              <CardActions sx={{ p: 2, pt: 0 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  color="inherit"
                  sx={{ textTransform: "none" }}
                >
                  Generate Architecture Flow
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Dashboard;
