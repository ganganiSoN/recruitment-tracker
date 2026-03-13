import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Backdrop, CircularProgress, Typography } from "@mui/material";
import { Requirement } from "./types/types";
import Navbar from "./components/navbar/Navbar.tsx";
import RequirementForm from "./components/requirement-form/RequirementForm.tsx";
import Dashboard from "./components/dashboard/Dashboard";
import AuthForm from "./components/auth-form/AuthForm";
import api from "../api/axiosClient";
import Analytics from "./components/analytics/Analytics";
import HrSection from "./components/hr-section/HrSection.tsx";

function App() {
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  // 1. Check local storage immediately on load to see if they are already logged in
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [isFetching, setIsFetching] = useState<boolean>(true);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  useEffect(() => {
    if (!token) return;
    const fetchRequirements = async () => {
      setIsFetching(true);
      try {
        const response = await api.get("/requirements");
        setRequirements(response.data);
      } catch (error: any) {
        console.error("Failed to fetch requirements:", error);
        if (error.response?.status === 401) handleLogout();
      } finally {
        setIsFetching(false);
      }
    };

    fetchRequirements();
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  // 3. Conditional Rendering (The Bouncer)
  if (!token) {
    // Locked out state
    return (
      <div style={{ backgroundColor: "#f8fafc", minHeight: "100vh" }}>
        <AuthForm onLogin={(newToken: string) => setToken(newToken)} />
      </div>
    );
  }

  const handleAddRequirement = async (newReq: Partial<Requirement>) => {
    try {
      const response = await api.post("/requirements", newReq);

      // Update the React UI with the permanently saved requirement
      setRequirements([response.data, ...requirements]);
    } catch (error) {
      console.error("Failed to save requirement:", error);
      throw error;
    }
  };

  const handleDeleteRequirement = async (id: string) => {
    // Optional: Add a quick browser confirmation so you don't accidentally click it
    if (!window.confirm("Are you sure you want to delete this architecture?"))
      return;

    setIsProcessing(true);

    try {
      // Send the delete request to the backend
      await api.delete(`/requirements/${id}`);

      // Instantly update the React UI by filtering out the deleted ID
      setRequirements(requirements.filter((req) => req._id !== id));
    } catch (error) {
      console.error("Failed to delete requirement:", error);
      alert("Error deleting requirement. Please try again.");
    } finally {
      setIsProcessing(false); // Unlock screen
    }
  };

  const handleUpdateRequirement = async (
    id: string,
    updatedData: Partial<Requirement>,
  ) => {
    setIsProcessing(true);
    try {
      const response = await api.put(`/requirements/${id}`, updatedData);

      // Instantly swap out the old requirement with the newly generated one in the UI
      setRequirements(
        requirements.map((req) => (req._id === id ? response.data : req)),
      );
    } catch (error) {
      console.error("Failed to update requirement:", error);
      alert("Error updating requirement.");
    } finally {
      setIsProcessing(false); // Unlock screen
    }
  };

  return (
    <Router>
      <div style={{ backgroundColor: "#f8fafc", minHeight: "100vh" }}>
        <Navbar onLogout={handleLogout} />

        <Backdrop
          open={isProcessing}
          sx={{
            color: "#fff",
            zIndex: (theme) => theme.zIndex.drawer + 1,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <CircularProgress color="inherit" />
          <Typography variant="h6">AI is processing architecture...</Typography>
        </Backdrop>

        <main style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
          {/* 3. Define the separate pages */}
          <Routes>
            {/* PAGE 1: The Dashboard (List & Analytics) */}
            <Route
              path="/"
              element={
                <>
                  <Analytics requirements={requirements} />
                  <Dashboard
                    requirements={requirements}
                    onDelete={handleDeleteRequirement}
                    onEdit={handleUpdateRequirement}
                  />
                </>
              }
            />

            {/* PAGE 2: The Form */}
            <Route
              path="/add"
              element={<RequirementForm onAdd={handleAddRequirement} />}
            />

            <Route path="hr" element={<HrSection />} />

            {/* Fallback: If they type a weird URL, send them back to the dashboard */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
