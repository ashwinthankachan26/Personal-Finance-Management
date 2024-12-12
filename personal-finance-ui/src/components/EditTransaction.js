import React, { useState, useEffect } from "react";
import { Modal, Box, TextField, Button , Typography } from "@mui/material";

const EditTransaction = ({ open, onClose, transaction, onSave }) => {
  const [updatedTransaction, setUpdatedTransaction] = useState({});

  // Set the initial state when the modal opens
  useEffect(() => {
    if (transaction) {
      setUpdatedTransaction(transaction);
    }
  }, [transaction]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdatedTransaction((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    onSave(updatedTransaction);
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 400,
          bgcolor: "background.paper",
          boxShadow: 24,
          p: 4,
        }}
      >
        <Typography variant="h6" gutterBottom>
          Edit Transaction
        </Typography>
        <TextField
          name="description"
          label="Description"
          fullWidth
          margin="normal"
          value={updatedTransaction.description || ""}
          onChange={handleChange}
        />
        <TextField
          name="amount"
          label="Amount"
          type="number"
          fullWidth
          margin="normal"
          value={updatedTransaction.amount || ""}
          onChange={handleChange}
        />
        <TextField
          name="date"
          label="Date"
          type="date"
          fullWidth
          margin="normal"
          value={updatedTransaction.date || ""}
          onChange={handleChange}
          InputLabelProps={{
            shrink: true,
          }}
        />
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
          <Button onClick={onClose} sx={{ marginRight: 2 }}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleSubmit}>
            Save
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default EditTransaction;
