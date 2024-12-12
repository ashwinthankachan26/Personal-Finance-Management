import React, { useState, useEffect } from "react";
import { Card, CardContent, Typography } from "@mui/material";
import IncomeIcon from "@mui/icons-material/AttachMoney";
import ExpenseIcon from "@mui/icons-material/MoneyOff";
import BalanceIcon from "@mui/icons-material/AccountBalanceWallet";
import TransactionsIcon from "@mui/icons-material/Receipt";
import axios from "axios";

import "../styles/StatisticsCards.css";

const StatisticsCards = ({ selectedDate }) => {
  const [stats, setStats] = useState({});

  useEffect(() => {
    const fetchStats = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user || !user.userId) return;

      try {
        const response = await axios.get(`http://localhost:8080/transactions/user/${user.userId}`);
        const transactions = response.data;

        const filteredTransactions = transactions.filter((transaction) => {
          const transactionDate = new Date(transaction.date);
          return (
            transactionDate.getFullYear() === selectedDate.getFullYear() &&
            transactionDate.getMonth() === selectedDate.getMonth()
          );
        });

        const income = filteredTransactions
          .filter((t) => t.type === "Credit")
          .reduce((sum, t) => sum + t.amount, 0);
        const expense = filteredTransactions
          .filter((t) => t.type === "Debit")
          .reduce((sum, t) => sum + t.amount, 0);

        setStats({
          income,
          expense,
          cashInHand: income - expense,
          transactionsCount: filteredTransactions.length,
        });
      } catch (err) {
        console.error("Error fetching stats:", err);
      }
    };

    fetchStats();
  }, [selectedDate]);

  return (
    <div className="statistics-cards">
      {[
        { label: "Income", value: `$${stats.income}`, icon: <IncomeIcon />, color: "#10b981" },
        { label: "Expense", value: `$${stats.expense}`, icon: <ExpenseIcon />, color: "#ef4444" },
        { label: "Cash in Hand", value: `$${stats.cashInHand}`, icon: <BalanceIcon />, color: "#3b82f6" },
        { label: "Transactions", value: stats.transactionsCount, icon: <TransactionsIcon />, color: "#ec4899" },
      ].map((stat, index) => (
        <Card key={index} className="stat-card" style={{ borderLeft: `5px solid ${stat.color}` }}>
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
