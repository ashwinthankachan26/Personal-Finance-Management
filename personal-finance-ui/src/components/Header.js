import React from "react";
import { Avatar, Typography } from "@mui/material";
import "../styles/Header.css";

const Header = () => {
  return (
    <div className="header">
      <div className="header-profile">
        <Avatar src="https://via.placeholder.com/150" alt="Profile" />
        <div>
          <Typography variant="h6">John Doe</Typography>
          <Typography variant="body2">john.doe@example.com</Typography>
        </div>
      </div>
      <select className="header-select">
        <option>April 2024</option>
        <option>May 2024</option>
      </select>
    </div>
  );
};

export default Header;
