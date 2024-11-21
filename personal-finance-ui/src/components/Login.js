import React from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import { TextField, Button, Typography, Box } from "@mui/material";
import "../styles/Login.css";

const Login = () => {
  const navigate = useNavigate(); // Initialize useNavigate

  // Handler for login
  const handleLogin = (event) => {
    event.preventDefault(); // Prevent default form submission

    // Add authentication logic here (e.g., API calls)
    // If authentication is successful:
    navigate("/dashboard"); // Redirect to Dashboard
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
        <form className="login-form" onSubmit={handleLogin}>
          <TextField
            label="Email"
            type="email"
            variant="outlined"
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            required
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
