import { Box, Typography } from "@mui/material";
import mermaid from "mermaid";
import { useEffect, useRef } from "react";

mermaid.initialize({
  startOnLoad: true,
  theme: "neutral",
  securityLevel: "loose",
});

function MermaidDiagram({ chart }) {
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current && chart) {
      // 1. Reset the div so Mermaid knows it needs to draw a new chart
      chartRef.current.removeAttribute("data-processed");

      // 2. Insert the raw code from your database
      chartRef.current.innerHTML = chart;

      // 3. Command Mermaid to convert the text into a visual SVG
      mermaid.contentLoaded();
    }
  }, [chart]);

  // If there is no chart code, don't render the box at all
  if (!chart) return null;

  return (
    <Box
      sx={{
        mt: 3,
        p: 2,
        border: "1px solid #e2e8f0",
        borderRadius: 2,
        backgroundColor: "#f8fafc",
        overflowX: "auto",
      }}
    >
      <Typography
        variant="overline"
        sx={{ color: "#64748b", fontWeight: "bold" }}
      >
        AI Generated Architecture
      </Typography>

      {/* The class "mermaid" is strictly required by the library */}
      <div className="mermaid" ref={chartRef}>
        {chart}
      </div>
    </Box>
  );
}

export default MermaidDiagram;
