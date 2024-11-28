import React, { useState, useEffect } from "react";
import { Card, CardContent, Typography } from "@mui/material";
import IncomeIcon from "@mui/icons-material/AttachMoney";
import ExpenseIcon from "@mui/icons-material/MoneyOff";
import BalanceIcon from "@mui/icons-material/AccountBalanceWallet";
import TransactionsIcon from "@mui/icons-material/Receipt";
import axios from "axios";

import "../styles/StatisticsCards.css";

const StatisticsCards = () => {
  const [stats, setStats] = useState({});

  useEffect(() => {
    const fetchTransactionData = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user || !user.userId) {
          throw new Error("User not logged in");
        }

        const userID = user.userId;
        const response = await axios.get(`http://localhost:8080/transactions/user/${userID}`);
        const transactions = response.data;

        let income = 0; // Credit (income)
        let expense = 0; // Debit (expense)
        let cashInHand = 0;
        let transactionsCount = transactions.length;

        transactions.forEach((transaction) => {
          if (transaction.amount > 0 && transaction.type === "Credit") {
            income += transaction.amount; // Credit (income)
          } else {
            expense += Math.abs(transaction.amount); // Debit (expense)
          }
        });

        // Assuming cash in hand is the remaining balance after expenses (can be adjusted as per your logic)
        cashInHand = income - expense;

        setStats({ income, expense, cashInHand, transactionsCount });
      } catch (err) {
        console.error("Error fetching transactions:", err);
      }
    };

    fetchTransactionData();
  }, []);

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