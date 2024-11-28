import React, { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableRow, Paper, Typography } from "@mui/material";
import axios from "axios";
import Sidebar from "./Sidebar";


const TransactionsHistory = () => {
  const [transactions, setTransactions] = useState([]);

  // Fetch transactions from backend API
  useEffect(() => {
    axios
      .get("/transactions") // Replace with your backend endpoint
      .then((response) => {
        setTransactions(response.data);
      })
      .catch((error) => {
        console.error("Error fetching transactions:", error);
      });
  }, []);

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
