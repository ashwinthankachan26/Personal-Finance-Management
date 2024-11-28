import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { TextField, Button, Typography, Box, Alert } from "@mui/material";
import "../styles/Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [logoutMessage, setLogoutMessage] = useState(""); // State for logout message
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if there is a logout message in location.state
    if (location.state?.message) {
      setLogoutMessage(location.state.message);
      // Clear the message after 5 seconds
      const timer = setTimeout(() => {
        setLogoutMessage("");
      }, 1000);
      // Cleanup the timer
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  // Handler for login
  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post("http://localhost:8080/auth/login", {
        email,
        password,
      });

      if (response.status === 200) {
        console.log("Login Response Data:", response.data); // Print response data to the console
        localStorage.setItem("user", JSON.stringify(response.data));
        navigate("/dashboard");
      }
    } catch (error) {
      setError("Invalid email or password");
    }
  };

  // Navigate to the signup page
  const goToSignUp = () => {
    navigate("/register");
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
        {/* Display logout success message */}
        {logoutMessage && <Alert severity="success">{logoutMessage}</Alert>}
        {error && <Alert severity="error">{error}</Alert>}
        <form className="login-form" onSubmit={handleLogin}>
          <TextField
            label="Email"
            type="email"
            variant="outlined"
            fullWidth
            margin="normal"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
          Don't have an account?{" "}
          <Button onClick={goToSignUp} color="primary" size="small">
            Sign up
          </Button>
        </Typography>
      </Box>
    </div>
  );
};

export default Login;
