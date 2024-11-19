import React from "react";
import { Card, CardContent, Typography } from "@mui/material";
import IncomeIcon from "@mui/icons-material/AttachMoney";
import ExpenseIcon from "@mui/icons-material/MoneyOff";
import BalanceIcon from "@mui/icons-material/AccountBalanceWallet";
import TransactionsIcon from "@mui/icons-material/Receipt";

import "../styles/StatisticsCards.css";

const stats = [
  { label: "Income", value: "₹15,000", icon: <IncomeIcon />, color: "#10b981" },
  { label: "Expense", value: "₹8,540", icon: <ExpenseIcon />, color: "#ef4444" },
  { label: "Cash in Hand", value: "₹6,460", icon: <BalanceIcon />, color: "#3b82f6" },
  { label: "Transactions", value: "15", icon: <TransactionsIcon />, color: "#ec4899" },
];

const StatisticsCards = () => {
  return (
    <div className="statistics-cards">
      {stats.map((stat, index) => (
        <Card key={index} className="stat-card" data-color="green" style={{ borderLeft: `5px solid ${stat.color}` }}>
          <CardContent>
            <Typography variant="h6">{stat.label}</Typography>
            <Typography variant="h4">{stat.value}</Typography>
            <div className="stat-icon">{stat.icon}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatisticsCards;
