import React, { useState, useEffect } from "react";
import { Table, TableBody, TableCell, TableHead, TableRow, Paper, Typography, Button, TextField, Modal, Box } from "@mui/material";
import axios from "axios";
import Sidebar from "./Sidebar";
import "../styles/Budget.css";

const Budget = () => {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [newBudget, setNewBudget] = useState({
    limitAmount: "",
    category: "",
    startDate: "",
    endDate: "",
  });

  // Fetch the logged-in user's ID
  const userId = JSON.parse(localStorage.getItem("user"))?.userId;

  useEffect(() => {
    const fetchBudgets = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user || !user.userId) {
        setError("User not logged in");
        setLoading(false);
        return;
      }

      const userID = user.userId;

      try {
        const response = await axios.get(`http://localhost:8080/budgets/user/${userId}`);
        console.log("Fetched budgets:", response.data); // Debugging log

        // Map response data to ensure consistent field naming
        setBudgets(
          response.data.map((budget) => ({
            ...budget,
            budgetId: budget.budgetId,
          }))
        );
        setLoading(false);
      } catch (err) {
        console.error("Error fetching budgets:", err);
        setError("Failed to fetch budgets.");
        setLoading(false);
      }
    };

    fetchBudgets();
  }, [userId]);


  const handleAddBudget = async () => {
    if (!newBudget.startDate || !newBudget.endDate) {
      alert("Both Start Date and End Date are required.");
      return;
    }

    try {
      console.log("Payload being sent:", { ...newBudget, user: { userId } });
      const response = await axios.post("http://localhost:8080/budgets", { ...newBudget, user: { userId } });
      alert("Budget added successfully!");
      setBudgets((prev) => [...prev, response.data]);
      setAddModalOpen(false);
      setNewBudget({ limitAmount: "", category: "", startDate: "", endDate: "" }); // Reset form
    } catch (error) {
      console.error("Error adding budget:", error);
      alert("Failed to add budget.");
    }
  };


  const handleUpdateBudget = async (updatedBudget) => {
    if (!updatedBudget.budgetId) {
      alert("Invalid budget ID.");
      return;
    }

    try {
      console.log("Updating budget:", updatedBudget);
      const response = await axios.put(
        `http://localhost:8080/budgets/${updatedBudget.budgetId}`,
        updatedBudget
      );
      alert("Budget updated successfully!");

      setBudgets((prev) =>
        prev.map((budget) =>
          budget.budgetId === updatedBudget.budgetId ? response.data : budget
        )
      );
      setEditModalOpen(false);
    } catch (error) {
      console.error("Error updating budget:", error);
      alert("Failed to update budget.");
    }
  };

 const handleDeleteBudget = async (budgetId) => {
   // Confirm the deletion
   if (!budgetId) {
     console.error("Invalid budgetId:", budgetId); // Log undefined cases
     alert("Budget ID is invalid.");
     return;
   }

   const confirmDelete = window.confirm("Are you sure you want to delete this budget?");
   if (!confirmDelete) return;

   console.log("Deleting budget with ID:", budgetId);

   try {
     await axios.delete(`http://localhost:8080/budgets/${budgetId}`);
     alert("Budget deleted successfully!");
     setBudgets((prev) => prev.filter((budget) => budget.budgetId !== budgetId));
   } catch (error) {
     console.error("Error deleting budget:", error);
     alert("Failed to delete budget.");
   }
 };


  if (loading) return <Typography variant="h6">Loading budgets...</Typography>;
  if (error) return <Typography variant="h6" color="error">{error}</Typography>;

  return (
    <>
      <div className="budget-container">
        <Sidebar />
        <div className="budget-table-container">
          <Typography variant="h5" gutterBottom className="budget-header" >
            Budget Management
          </Typography>
          <Button variant="contained" color="primary" style={{ marginBottom: "20px" }}style={{ marginBottom: "20px" }} onClick={() => setAddModalOpen(true)}>
            Add Budget
          </Button>
          <Paper elevation={3} className="budget-paper">
            {budgets.length > 0 ? (
              <Table className="budget-table">
                <TableHead>
                  <TableRow>
                    <TableCell>Category</TableCell>
                    <TableCell>Limit Amount</TableCell>
                    <TableCell>Start Date</TableCell>
                    <TableCell>End Date</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {budgets.map((budget) => (
                    <TableRow key={budget.budgetId}>
                      <TableCell>{budget.category}</TableCell>
                      <TableCell>{budget.limitAmount}</TableCell>
                      <TableCell>{budget.startDate}</TableCell>
                      <TableCell>{budget.endDate}</TableCell>
                      <TableCell>
                        <Button
                          variant="contained"
                          color="primary"
                          onClick={() => {
                            setSelectedBudget(budget);
                            setEditModalOpen(true);
                          }}
                        >
                          Update
                        </Button>
                        <Button
                          variant="contained"
                          color="secondary"
                          style={{ marginLeft: "10px" }}
                          onClick={() => handleDeleteBudget(budget.budgetId)}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <Typography variant="h6" align="center" style={{ padding: "20px", color: "#6b7280" }}>
                No budgets added.
              </Typography>
            )}
          </Paper>
        </div>
      </div>

      {/* Add Budget Modal */}
      <Modal open={addModalOpen} onClose={() => setAddModalOpen(false)}>
        <Box sx={{ padding: 4, background: "white", margin: "10% auto", width: "50%" }}>
          <Typography variant="h6">Add New Budget</Typography>
          <TextField
            label="Limit Amount"
            fullWidth
            margin="normal"
            value={newBudget.limitAmount}
            onChange={(e) => setNewBudget({ ...newBudget, limitAmount: e.target.value })}
          />
          <TextField
            label="Category"
            fullWidth
            margin="normal"
            value={newBudget.category}
            onChange={(e) => setNewBudget({ ...newBudget, category: e.target.value })}
          />
          <TextField
            label="Start Date"
            type="date"
            fullWidth
            margin="normal"
            value={newBudget.startDate}
            onChange={(e) => setNewBudget({ ...newBudget, startDate: e.target.value })}
            InputLabelProps={{ shrink: true }}
          />
         <TextField
           label="End Date"
           type="date"
           fullWidth
           margin="normal"
           value={newBudget.endDate}
           onChange={(e) => setNewBudget({ ...newBudget, endDate: e.target.value })}
           InputLabelProps={{ shrink: true }}
         />
          <Button variant="contained" color="primary" onClick={handleAddBudget} style={{ marginTop: "20px" }}>
            Save
          </Button>
        </Box>
      </Modal>

      {/* Edit Budget Modal */}
      {selectedBudget && (
        <Modal open={editModalOpen} onClose={() => setEditModalOpen(false)}>
          <Box sx={{ padding: 4, background: "white", margin: "10% auto", width: "50%" }}>
            <Typography variant="h6">Edit Budget</Typography>
            <TextField
              label="Limit Amount"
              fullWidth
              margin="normal"
              value={selectedBudget.limitAmount}
              onChange={(e) =>
                setSelectedBudget({ ...selectedBudget, limitAmount: e.target.value })
              }
            />
            <TextField
              label="Category"
              fullWidth
              margin="normal"
              value={selectedBudget.category}
              onChange={(e) =>
                setSelectedBudget({ ...selectedBudget, category: e.target.value })
              }
            />
            <TextField
              label="Start Date"
              type="date"
              fullWidth
              margin="normal"
              value={selectedBudget.startDate}
              onChange={(e) =>
                setSelectedBudget({ ...selectedBudget, startDate: e.target.value })
              }
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              label="End Date"
              type="date"
              fullWidth
              margin="normal"
              value={selectedBudget.endDate}
              onChange={(e) =>
                setSelectedBudget({ ...selectedBudget, endDate: e.target.value })
              }
              InputLabelProps={{ shrink: true }}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={() => handleUpdateBudget(selectedBudget)}
              style={{ marginTop: "20px" }}
            >
              Save
            </Button>
          </Box>
        </Modal>
      )}
    </>
  );
};

export default Budget;
