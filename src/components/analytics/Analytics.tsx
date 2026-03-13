// src/components/Analytics.jsx
import { Box, Card, CardContent, Typography } from "@mui/material";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Requirement } from "../../types/types";

function Analytics({ requirements }: { requirements: Requirement[] }) {
  // 1. If there is no data, don't render the charts
  if (!requirements || requirements.length === 0) return null;

  // 2. Data Engineering: Crunch the numbers
  const safeCount = requirements.filter(
    (req) => req.riskLevel === "Safe",
  ).length;
  const warningCount = requirements.filter(
    (req) => req.riskLevel === "Warning",
  ).length;
  const criticalCount = requirements.filter(
    (req) => req.riskLevel === "Critical",
  ).length;

  // 3. Format the data for Recharts
  const data = [
    { name: "Safe", value: safeCount, color: "#22c55e" }, // Green
    { name: "Warning", value: warningCount, color: "#f59e0b" }, // Yellow
    { name: "Critical", value: criticalCount, color: "#ef4444" }, // Red
  ].filter((item) => item.value > 0); // Only show slices that actually have data

  return (
    <Card
      elevation={2}
      sx={{ mb: 4, borderRadius: 2, backgroundColor: "#ffffff" }}
    >
      <CardContent>
        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", color: "#0f172a", mb: 2 }}
        >
          System Risk Overview
        </Typography>

        <Box sx={{ width: "100%", height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                }}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}

export default Analytics;
