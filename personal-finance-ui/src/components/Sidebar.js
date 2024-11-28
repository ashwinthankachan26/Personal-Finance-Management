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

  // Define the menu items with routes
  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, route: "/dashboard" },
    { text: "Transactions History", icon: <HistoryIcon />, route: "/transactions-history" },
    { text: "New Transaction", icon: <AddCircleOutlineIcon />, route: "/new-transaction" },
//    { text: "Settings", icon: <SettingsIcon />, route: "/settings" },
    { text: "Log Out", icon: <LogoutIcon />, route: "/login" },
  ];

  const handleItemClick = (item) => {
    setActiveItem(item.text);
    if (item.text === "Log Out") {
      navigate(item.route, { state: { message: "User successfully logged out." } }); // Logout with state
    } else {
      navigate(item.route); // Navigate to the appropriate route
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
            onClick={() => handleItemClick(item)}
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
