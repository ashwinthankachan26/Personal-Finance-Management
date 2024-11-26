import React, { useState } from 'react';
import Sidebar from "./Sidebar";

import "../styles/NewTransaction.css";; // Add this for styling

const NewTransaction = () => {
    const [transactionType, setTransactionType] = useState('Expense');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState('');

    const handleSave = (e) => {
        e.preventDefault();
        // Save logic here
        console.log({
            transactionType,
            category,
            description,
            amount,
            date
        });
    };

    const handleTransactionTypeChange = (event) => {
            setTransactionType(event.target.value);
            setCategory(''); // Reset category when transaction type changes
        };

    return (
     <div className="dashboard-container">
        <Sidebar />
           <div className="dashboard-container">
                     <Sidebar />
                     <div className="transaction-page">
                         <div className="transaction-card">
                             <h2 className="page-title">New Transaction</h2>
                             <form className="transaction-form" onSubmit={handleSave}>
                                 <div className="form-group">
                                     <label>Transaction Type</label>
                                     {/* Dropdown for transaction type */}
                                     <select
                                         value={transactionType}
                                         onChange={handleTransactionTypeChange}
                                         className="form-input"
                                     >
                                         <option value="Expense">Expense</option>
                                         <option value="Income">Income</option>
                                     </select>
                                 </div>
                                 <div className="form-group">
                                     <label>Transaction Category</label>
                                     <div className="categories">
                                         {transactionType === 'Expense'
                                             ? ["Other", "Food", "Leisure", "Household", "Clothing", "Education", "Healthcare"].map((cat, index) => (
                                                 <button
                                                     key={index}
                                                     type="button"
                                                     className={`btn category-btn ${category === cat ? 'active' : ''}`}
                                                     onClick={() => setCategory(cat)}
                                                 >
                                                     {cat}
                                                 </button>
                                             ))
                                             : ["Salary", "Business", "Freelance", "Investment", "Other"].map((cat, index) => (
                                                 <button
                                                     key={index}
                                                     type="button"
                                                     className={`btn category-btn ${category === cat ? 'active' : ''}`}
                                                     onClick={() => setCategory(cat)}
                                                 >
                                                     {cat}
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
                                     <button type="submit" className="btn btn-save">
                                         Save Transaction
                                     </button>
                                     <button type="button" className="btn btn-cancel" onClick={() => console.log('Cancel')}>
                                         Cancel
                                     </button>
                                 </div>
                             </form>
                         </div>
                     </div>
                 </div>
        </div>
    );
};

export default NewTransaction;
