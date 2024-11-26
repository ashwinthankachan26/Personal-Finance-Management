import React, { useState, useEffect } from "react";
import { Avatar, Typography, TextField } from "@mui/material";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import "../styles/Header.css";

const Header = () => {
  const [user, setUser] = useState({ name: "", email: "" });
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    // Retrieve user data from localStorage
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  return (
    <div className="header">
      <div className="header-profile">
        <Avatar src="https://via.placeholder.com/150" alt="Profile" />
        <div>
          <Typography variant="h6">{user.name || "Guest"}</Typography>
          <Typography variant="body2">{user.email || "guest@example.com"}</Typography>
        </div>
      </div>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <DatePicker
          views={["year", "month"]}
          value={selectedDate}
          onChange={(newValue) => setSelectedDate(newValue)}
          renderInput={(params) => <TextField {...params} label="Select Month" />}
        />
      </LocalizationProvider>
    </div>
  );
};

export default Header;
