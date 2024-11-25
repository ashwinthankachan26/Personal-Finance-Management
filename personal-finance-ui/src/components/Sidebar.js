import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import HistoryIcon from "@mui/icons-material/History";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";

import "../styles/Sidebar.css";

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState("Dashboard");
  const navigate = useNavigate();

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon /> },
    { text: "Transactions History", icon: <HistoryIcon /> },
    { text: "New Transaction", icon: <AddCircleOutlineIcon /> },
    { text: "Settings", icon: <SettingsIcon /> },
    { text: "Log Out", icon: <LogoutIcon /> },
  ];

  const handleItemClick = (itemText) => {
    setActiveItem(itemText);
    if (itemText === "Log Out") {
      navigate("/login", { state: { message: "User successfully logged out." } }); // Pass state with logout message
    }
  };

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Zing Wallet</h2>
      <List>
        {menuItems.map((item, index) => (
          <ListItem
            button
            key={index}
            className={`sidebar-item ${activeItem === item.text ? "active" : ""}`}
            onClick={() => handleItemClick(item.text)}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </div>
  );
};

export default Sidebar;
