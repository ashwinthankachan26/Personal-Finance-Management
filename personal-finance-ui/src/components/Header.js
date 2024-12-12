import React, { useState, useEffect } from "react";
import { Avatar, Typography, TextField } from "@mui/material";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import "../styles/Header.css";

const Header = ({ selectedDate, setSelectedDate }) => {
  const [user, setUser] = useState({ name: "", email: "" });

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
        <div>
          <Typography variant="h6">{user.name || "Guest"}</Typography>
          <Typography variant="body2" style={{ paddingBottom: "10px"}}>{user.email || "guest@example.com" }</Typography>
        </div>
      </div>
      <LocalizationProvider dateAdapter={AdapterDateFns} style={{ paddingBottom: "10px"}}>
              <DatePicker
                views={["year", "month"]}
                label="Select Month"
                value={selectedDate}
                onChange={(newValue) => setSelectedDate(newValue)}
                renderInput={(params) => <TextField {...params} />}
              />
            </LocalizationProvider>
    </div>
  );
};

export default Header;