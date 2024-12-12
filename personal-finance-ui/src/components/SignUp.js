import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import axios from "axios"; // Import axios
import { TextField, Button, Typography, Box, Alert } from "@mui/material"; // Material UI components
import "../styles/SignUp.css"; // Import CSS file for SignUp

const SignUp = () => {
  const [email, setEmail] = useState(""); // State for email
  const [password, setPassword] = useState(""); // State for password
  const [name, setName] = useState(""); // State for name
  const [error, setError] = useState(""); // State for error messages
  const [success, setSuccess] = useState(""); // State for success messages
  const navigate = useNavigate(); // Initialize useNavigate

  const handleSignUp = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post("http://localhost:8080/auth/signup", {
        name,
        email,
        password,
      });

      if (response.status === 201) {
        setSuccess("Account created successfully! Redirecting to login...");
        setTimeout(() => navigate("/"), 2000); // Redirect to login page after success
      }
    } catch (error) {
      if (error.response && error.response.status === 409) {
        setError("Email is already registered.");
      } else {
        setError("Failed to create an account. Please try again.");
      }
      setSuccess(""); // Clear success message on error
    }
  };

  return (
    <div className="signup-page">
      <Box className="signup-container">
        <Typography variant="h4" className="signup-title">
          Create an Account
        </Typography>
        <Typography variant="body1" className="signup-subtitle">
          Sign up to get started
        </Typography>
        {error && <Alert severity="error">{error}</Alert>}
        {success && <Alert severity="success">{success}</Alert>}
        <form className="signup-form" onSubmit={handleSignUp}>
          <TextField
            label="Name"
            type="text"
            variant="outlined"
            fullWidth
            margin="normal"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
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
            className="signup-button"
          >
            Sign Up
          </Button>
        </form>
        <Typography variant="body2" className="signup-footer">
          Already have an account? <a href="/">Log in</a>
        </Typography>
      </Box>
    </div>
  );
};

export default SignUp;
