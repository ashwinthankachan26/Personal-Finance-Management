import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Button,
} from "@mui/material";
import axios from "axios";
import Sidebar from "./Sidebar";
import "../styles/TransactionHistory.css";
import EditTransaction from "./EditTransaction";

const TransactionsHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user || !user.userId) {
          setError("User not logged in");
          setLoading(false);
          return;
        }

        const userID = user.userId;

        const response = await axios.get(`http://localhost:8080/transactions/user/${userID}`);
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

  const handleDelete = async (transactionId) => {
    console.log("Transaction ID to delete:", transactionId); // Debugging log
    if (!transactionId || isNaN(transactionId)) {
      console.error("Invalid transaction ID:", transactionId);
      alert("Failed to delete: Invalid transaction ID.");
      return;
    }

    try {
      const response = await axios.delete(`http://localhost:8080/transactions/${transactionId}`);
      alert("Transaction deleted successfully!");
      setTransactions((prev) => prev.filter((transaction) => transaction.transactionId !== transactionId));
    } catch (error) {
      console.error("Error deleting transaction:", error);
      alert("Failed to delete transaction: " + (error.response?.data || "Unknown error"));
    }
  };

  const handleUpdate = (transaction) => {
    setSelectedTransaction(transaction);
    setEditModalOpen(true);
  };

  const handleSave = async (updatedTransaction) => {
    try {
      const response = await axios.put(
        `http://localhost:8080/transactions/${updatedTransaction.transactionId}`,
        updatedTransaction
      );
      alert("Transaction updated successfully!");
      setTransactions((prev) =>
        prev.map((transaction) =>
          transaction.transactionId === updatedTransaction.transactionId
            ? { ...updatedTransaction }
            : transaction
        )
      );
      setEditModalOpen(false);
    } catch (error) {
      console.error("Error updating transaction:", error);
      alert("Failed to update transaction.");
    }
  };

  const groupTransactionsByMonth = (transactions) => {
    const grouped = {};
    transactions.forEach((transaction) => {
      const date = new Date(transaction.date);
      const monthYear = `${date.toLocaleString("default", { month: "long" })} ${date.getFullYear()}`;
      if (!grouped[monthYear]) {
        grouped[monthYear] = [];
      }
      grouped[monthYear].push(transaction);
    });
    return grouped;
  };

  if (loading) {
    return <Typography variant="h6">Loading your transactions...</Typography>;
  }

  if (error) {
    return <Typography variant="h6" color="error">{error}</Typography>;
  }

  const groupedTransactions = groupTransactionsByMonth(transactions);

  return (
    <div className="TransactionHistory-container">
      <Sidebar />
      <div className="transaction-table-container">
        <Typography variant="h5" gutterBottom className="transaction-header" style={{ paddingLeft: "10px"}}>
          Transactions
        </Typography>
        {Object.entries(groupedTransactions).map(([monthYear, transactions]) => (
          <div key={monthYear} className="month-group" style={{ paddingBottom: "20px" ,paddingLeft: "10px"}}>
            <Typography variant="h6" gutterBottom className="month-header">
              {monthYear}
            </Typography>
            <Paper elevation={3} className="transaction-paper">
              <Table className="transaction-table">
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell align="right">Amount ($)</TableCell>
                    <TableCell align="right" style={{ paddingRight: "80px" }}>
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {transactions.map((transaction) => (
                    <TableRow key={transaction.transactionId}>
                      <TableCell>{transaction.date}</TableCell>
                      <TableCell>{transaction.description}</TableCell>
                      <TableCell align="right">{transaction.amount}</TableCell>
                      <TableCell align="right">
                        <Button
                          variant="contained"
                          color="primary"
                          size="small"
                          onClick={() => handleUpdate(transaction)}
                          style={{ marginRight: "10px" }}
                        >
                          Update
                        </Button>
                        <Button
                          variant="contained"
                          color="secondary"
                          size="small"
                          onClick={() => handleDelete(transaction.transactionId)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Paper>
          </div>
        ))}
      </div>
      <EditTransaction
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        transaction={selectedTransaction}
        onSave={handleSave}
      />
    </div>
  );
};

export default TransactionsHistory;
