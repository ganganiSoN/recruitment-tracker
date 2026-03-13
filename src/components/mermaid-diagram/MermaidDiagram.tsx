// src/components/MermaidDiagram.tsx
import { useEffect, useState } from "react";
import mermaid from "mermaid";
import { Box, Typography } from "@mui/material";

// Initialize Mermaid globally
mermaid.initialize({
  startOnLoad: false,
  theme: "default",
  securityLevel: "loose",
});

// 1. Define the exact shape of the props
interface MermaidDiagramProps {
  chart: string;
}

function MermaidDiagram({ chart }: MermaidDiagramProps) {
  // 2. Type your state variables
  const [svgContent, setSvgContent] = useState<string>("");
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    // 3. Prevent memory leaks if the component unmounts during AI rendering
    let isMounted = true;

    const renderDiagram = async () => {
      // If there's no chart string, do nothing
      if (!chart) return;

      try {
        setHasError(false);
        // Mermaid requires a unique ID for each render to avoid conflicts
        const uniqueId = `mermaid-${Math.random().toString(36).substring(2, 9)}`;

        // Await the SVG generation
        const { svg } = await mermaid.render(uniqueId, chart);

        if (isMounted) {
          setSvgContent(svg);
        }
      } catch (error) {
        console.error("Mermaid syntax error:", error);
        if (isMounted) {
          setHasError(true);
        }
      }
    };

    renderDiagram();

    return () => {
      isMounted = false;
    };
  }, [chart]);

  // Error State Handling
  if (hasError) {
    return (
      <Box
        sx={{
          p: 2,
          border: "1px dashed red",
          borderRadius: 1,
          mt: 2,
          textAlign: "center",
        }}
      >
        <Typography color="error" variant="body2">
          Failed to render architecture diagram. The AI provided invalid Mermaid
          syntax.
        </Typography>
      </Box>
    );
  }

  // Loading State
  if (!svgContent) {
    return (
      <Typography
        color="textSecondary"
        variant="body2"
        sx={{ mt: 2, textAlign: "center" }}
      >
        Rendering diagram...
      </Typography>
    );
  }

  // Success State
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        my: 2,
        p: 2,
        overflowX: "auto",
        backgroundColor: "#ffffff",
        borderRadius: 1,
        border: "1px solid #e2e8f0",
      }}
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  );
}

export default MermaidDiagram;
