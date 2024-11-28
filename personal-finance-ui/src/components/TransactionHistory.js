import React, { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableRow, Paper, Typography } from "@mui/material";
import axios from "axios";
import Sidebar from "./Sidebar";

const TransactionsHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        // Retrieve the logged-in user ID from localStorage
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user || !user.userId) {
          setError("User not logged in");
          setLoading(false);
          return;
        }

        const userID = user.userId;

        // Fetch transactions for the specific user
        const response = await axios.get(`http://localhost:8080/transactions/user/${userID}`);

        // If no transactions are found, it will still return an empty array
        setTransactions(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching transactions:", err);
        setError("0 transactions.");
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  if (loading) {
    return <Typography variant="h6">Loading your transactions...</Typography>;
  }

  if (error) {
    return <Typography variant="h6" color="error">{error}</Typography>;
  }

  return (
    <div className="TransactionHistory-container">
      <Sidebar />
      <div style={{ padding: "20px" }}>
        <Typography variant="h5" gutterBottom>
          Transactions History
        </Typography>
        <Paper elevation={3} style={{ padding: "20px" }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Description</TableCell>
                <TableCell align="right">Amount (₹)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {transactions.length > 0 ? (
                transactions.map((transaction, index) => (
                  <TableRow key={index}>
                    <TableCell>{transaction.date}</TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell align="right">{transaction.amount}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} align="center">
                    No transactions available.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Paper>
      </div>
    </div>
  );
};

export default TransactionsHistory;
