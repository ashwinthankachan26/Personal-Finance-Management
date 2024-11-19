import React, { useState } from "react";
import { List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import HistoryIcon from "@mui/icons-material/History";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";

import "../styles/Sidebar.css";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, active: true },
    { text: "Transactions History", icon: <HistoryIcon />, active: false },
    { text: "New Transaction", icon: <AddCircleOutlineIcon />, active: false },
    { text: "Settings", icon: <SettingsIcon />, active: false },
    { text: "Log Out", icon: <LogoutIcon />, active: false },
  ];

  return (
      <div className="sidebar">
        <h2 className="sidebar-title">Zing Wallet</h2>
        <List>
          {menuItems.map((item, index) => (
            <ListItem
              button
              key={index}
              className={`sidebar-item ${item.active ? "active" : ""}`}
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
