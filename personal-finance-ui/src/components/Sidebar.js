import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import HistoryIcon from "@mui/icons-material/History";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import LogoutIcon from "@mui/icons-material/Logout";
import Budget from "./Budget.js";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";


import "../styles/Sidebar.css";

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState("");
  const navigate = useNavigate();
  const location = useLocation(); // Get the current route

  // Define the menu items with routes
  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, route: "/dashboard" },
    { text: "Transactions History", icon: <HistoryIcon />, route: "/transactions-history" },
    { text: "New Transaction", icon: <AddCircleOutlineIcon />, route: "/new-transaction" },
    { text: "Budget", icon: <EmojiEventsIcon />, route: "/budget" },
    { text: "Log Out", icon: <LogoutIcon />, route: "/login" },
  ];

  // Sync activeItem with the current route
  useEffect(() => {
    const currentItem = menuItems.find((item) => item.route === location.pathname);
    if (currentItem) {
      setActiveItem(currentItem.text);
    }
  }, [location, menuItems]);

  const handleItemClick = (item) => {
    setActiveItem(item.text);
    if (item.text === "Log Out") {
      navigate(item.route, { state: { message: "User successfully logged out." } });
    } else {
      navigate(item.route);
    }
  };

  return (
    <div className="sidebar">
      <h2 className="sidebar-title" style={{ paddingLeft: "20px"}}>My Finance</h2>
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
