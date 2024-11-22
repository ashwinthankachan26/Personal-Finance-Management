import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import axios from "axios"; // Import axios
import { TextField, Button, Typography, Box, Alert } from "@mui/material"; // Import Material UI components
import "../styles/Login.css"; // Import CSS file

const Login = () => {
  const [email, setEmail] = useState(""); // State for email
  const [password, setPassword] = useState(""); // State for password
  const [error, setError] = useState(""); // State for error messages
  const navigate = useNavigate(); // Initialize useNavigate

  // Handler for login
  const handleLogin = async (event) => {
    event.preventDefault(); // Prevent default form submission

    try {
      const response = await axios.post("http://localhost:8080/auth/login", {
                               email,
                               password,
      });


      if (response.status === 200) {
        // Save user data (or token) to localStorage for session management
        localStorage.setItem("user", JSON.stringify(response.data));
        navigate("/dashboard"); // Redirect to Dashboard
      }
    } catch (error) {
      // Handle invalid credentials
      setError("Invalid email or password");
    }
  };

  return (
    <div className="login-page">
      <Box className="login-container">
        <Typography variant="h4" className="login-title">
          Welcome Back
        </Typography>
        <Typography variant="body1" className="login-subtitle">
          Please log in to your account
        </Typography>
        {error && <Alert severity="error">{error}</Alert>} {/* Display error */}
        <form className="login-form" onSubmit={handleLogin}>
          <TextField
            label="Email"
            type="email"
            variant="outlined"
            fullWidth
            margin="normal"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)} // Update email state
          />
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)} // Update password state
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            className="login-button"
          >
            Login
          </Button>
        </form>
        <Typography variant="body2" className="login-footer">
          Don't have an account? <a href="/register">Sign up</a>
        </Typography>
      </Box>
    </div>
  );
};

export default Login;
