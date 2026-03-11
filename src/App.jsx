import { useState } from "react";
import Navbar from "./components/navbar/Navbar";
import RequirementForm from "./components/requirement/Requirement";
import Dashboard from "./components/dashboard/Dashboard";
import { useEffect } from "react";
import AuthForm from "./components/auth-form/AuthForm";
import api from "../api/axiosClient";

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

    // We create a new array containing all old requirements, plus the new one
    setRequirements([...requirements, newReq]);
  };

  return (
    <div>
      <Navbar onLogout={handleLogout}></Navbar>
      <main style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
        <RequirementForm onAdd={handleAddRequirement} />
        {/* Pass the data array as a prop to the Dashboard */}
        <Dashboard requirements={requirements} />
      </main>
    </div>
  );
}

export default App;
