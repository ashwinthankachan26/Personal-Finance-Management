import React, { useState } from "react";
import Sidebar from "./Sidebar";
import axios from "axios";

import "../styles/NewTransaction.css";

const NewTransaction = () => {
    const [transactionType, setTransactionType] = useState("Expense");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState("");

    const handleSave = async (e) => {
        e.preventDefault();

        const user = JSON.parse(localStorage.getItem("user"));
                if (!user || !user.userId) {
                  throw new Error("User not logged in");
                }

        const existingUserID = user.userId;

        const transactionData = {
            type: transactionType === "Expense" ? "Debit" : "Credit",
            category: category || "Other",
            description,
            amount: parseFloat(amount),
            date,
            user: { userId: existingUserID },
        };

        console.log("Transaction Data to Save:", transactionData);

        try {
            const response = await axios.post("http://localhost:8080/transactions", transactionData, {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (response.status === 200 || response.status === 201) {
                const savedTransaction = response.data;
                console.log("Transaction saved:", savedTransaction);

                setCategory("");
                setDescription("");
                setAmount("");
                setDate("");
                setTransactionType("Expense");

                alert("Transaction saved successfully!");
            } else {
                alert("Failed to save transaction.");
            }
        } catch (error) {
            console.error("Error saving transaction:", error);
            alert("An error occurred while saving the transaction.");
        }
    };

    return (
        <div className="dashboard-container">
            <Sidebar />
            <div className="transaction-page">
                <div className="transaction-card">
                    <h2 className="page-title">New Transaction</h2>
                    <form className="transaction-form" onSubmit={handleSave}>
                        <div className="form-group">
                            <label>Transaction Type</label>
                            <select
                                value={transactionType}
                                onChange={(e) => {
                                    setTransactionType(e.target.value);
                                    setCategory("");
                                }}
                                className="form-input"
                            >
                                <option value="Expense">Expense</option>
                                <option value="Income">Income</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Transaction Category</label>
                            <div className="categories">
                                {transactionType === "Expense"
                                    ? ["Other", "Food", "Leisure", "Household", "Clothing", "Education", "Healthcare"].map((cat, index) => (
                                        <button
                                            key={index}
                                            type="button"
                                            className={`btn category-btn ${category === cat ? "active" : ""}`}
                                            onClick={() => setCategory(cat)}
                                        >
                                            {cat}
                                        </button>
                                    ))
                                    : ["Salary", "Business", "Freelance", "Investment", "Other"].map((types, index) => (
                                        <button
                                            key={index}
                                            type="button"
                                            className={`btn category-btn ${category === types ? "active" : ""}`}
                                            onClick={() => setCategory(types)}
                                        >
                                            {types}
                                        </button>
                                    ))}
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Transaction Description</label>
                            <input
                                type="text"
                                placeholder="Enter description"
                                className="form-input"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label>Amount</label>
                            <input
                                type="number"
                                placeholder="Enter amount"
                                className="form-input"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label>Date</label>
                            <input
                                type="date"
                                className="form-input"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                            />
                        </div>
                        <div className="form-buttons">
                            <button type="submit" className="btn btn-save" onClick={() => handleSave}>
                                Save Transaction
                            </button>
                            <button
                                type="button"
                                className="btn btn-cancel"
                                onClick={() => console.log("Cancel")}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default NewTransaction;
