import { Box, Button, Link, Paper, TextField, Typography } from "@mui/material";
import { useState } from "react";
import api from "../../../api/axiosClient.ts";

interface AuthFormProps {
  onLogin: (token: string) => void;
}

function AuthForm({ onLogin }: AuthFormProps) {
  const [isLoginMode, setIsLoginMode] = useState<boolean>(true);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");

    // Determine which endpoint to hit based on the mode
    const endpoint = isLoginMode ? "/auth/login" : "/auth/register";

    try {
      const response = await api.post(endpoint, { email, password });

      //   await fetch(`http://localhost:5000${endpoint}`, {
      //     method: "POST",
      //     headers: { "Content-Type": "application/json" },
      //     body: JSON.stringify({ email, password }),
      //   });

      //   const data = await response.json();

      //   if (!response.ok) {
      //     throw new Error(data.message || "Authentication failed");
      //   }

      if (isLoginMode) {
        // If logging in, save the VIP wristband (JWT) to the browser's local storage
        localStorage.setItem("token", response.data.token);
        // Tell the parent component (App.jsx) that we are successfully logged in
        onLogin(response.data.token);
      } else {
        // If registering, switch to login mode automatically so they can sign in
        setIsLoginMode(true);
        setEmail("");
        setPassword("");
        alert("Registration successful! Please log in.");
      }
    } catch (error: any) {
      console.log("::: error.message", error.message);
      setError(error.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
      }}
    >
      <Paper elevation={3} sx={{ p: 4, width: "100%", maxWidth: 400 }}>
        <Typography
          variant="h5"
          align="center"
          gutterBottom
          sx={{ fontWeight: "bold" }}
        >
          {isLoginMode ? "Sign In" : "Create Account"}
        </Typography>

        {/* Display errors if they exist */}
        {error && (
          <Typography
            color="error"
            align="center"
            sx={{ mb: 2, fontSize: "0.9rem" }}
          >
            {error}
          </Typography>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            fullWidth
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            fullWidth
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{
              mt: 1,
              backgroundColor: "#2563eb",
              "&:hover": { backgroundColor: "#1d4ed8" },
            }}
          >
            {isLoginMode ? "Login" : "Register"}
          </Button>
        </Box>

        <Box sx={{ mt: 3, textAlign: "center" }}>
          <Typography variant="body2">
            {isLoginMode
              ? "Don't have an account? "
              : "Already have an account? "}
            <Link
              component="button"
              variant="body2"
              onClick={() => {
                setIsLoginMode(!isLoginMode);
                setError("");
              }}
              sx={{ cursor: "pointer", fontWeight: "bold" }}
            >
              {isLoginMode ? "Sign up here" : "Log in here"}
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}

export default AuthForm;
