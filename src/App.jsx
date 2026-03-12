import { useState } from "react";
import Navbar from "./components/navbar/Navbar";
import RequirementForm from "./components/requirement/Requirement";
import Dashboard from "./components/dashboard/Dashboard";
import { useEffect } from "react";
import AuthForm from "./components/auth-form/AuthForm";
import api from "../api/axiosClient";
import Analytics from "./components/analytics/Analytics";

function App() {
  const [requirements, setRequirements] = useState([]);
  // 1. Check local storage immediately on load to see if they are already logged in
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    if (!token) return;
    const fetchRequirements = async () => {
      try {
        const response = await api.get("/requirements");
        setRequirements(response.data);
      } catch (error) {
        console.error("Failed to fetch requirements:", error);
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
        <AuthForm onLogin={(newToken) => setToken(newToken)} />
      </div>
    );
  }

  const handleAddRequirement = async (newReq) => {
    try {
      const response = await api.post("/requirements", newReq);

      // Update the React UI with the permanently saved requirement
      setRequirements([response.data, ...requirements]);
    } catch (error) {
      console.error("Failed to save requirement:", error);
    }
  };

  const handleDeleteRequirement = async (id) => {
    // Optional: Add a quick browser confirmation so you don't accidentally click it
    if (!window.confirm("Are you sure you want to delete this architecture?"))
      return;

    try {
      // Send the delete request to the backend
      await api.delete(`/requirements/${id}`);

      // Instantly update the React UI by filtering out the deleted ID
      setRequirements(requirements.filter((req) => req._id !== id));
    } catch (error) {
      console.error("Failed to delete requirement:", error);
      alert("Error deleting requirement. Please try again.");
    }
  };

  const handleUpdateRequirement = async (id, updatedData) => {
    try {
      const response = await api.put(`/requirements/${id}`, updatedData);

      // Instantly swap out the old requirement with the newly generated one in the UI
      setRequirements(
        requirements.map((req) => (req._id === id ? response.data : req)),
      );
    } catch (error) {
      console.error("Failed to update requirement:", error);
      alert("Error updating requirement.");
    }
  };

  return (
    <div>
      <Navbar onLogout={handleLogout}></Navbar>
      <main style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <RequirementForm onAdd={handleAddRequirement} />
        <Analytics requirements={requirements} />
        {/* Pass the data array as a prop to the Dashboard */}
        <Dashboard
          requirements={requirements}
          onDelete={handleDeleteRequirement}
          onEdit={handleUpdateRequirement}
        />
      </main>
    </div>
  );
}

export default App;
