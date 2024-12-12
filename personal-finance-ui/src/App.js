import React from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatisticsCards from "./components/StatisticsCards";
import ExpenseChart from "./components/ExpenseChart";
import BudgetChart from "./components/BudgetChart";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import NewTransaction from "./components/NewTransaction";
import TransactionHistory from "./components/TransactionHistory";
import EditTransaction from "./components/EditTransaction";
import Budget from "./components/Budget";
import "./styles/App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Login Route */}
        <Route path="/login" element={<Login />} />

        {/* SignUp Route */}
        <Route path="/register" element={<SignUp />} /> {/* Added route for SignUp */}

        {/* Dashboard Route */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* NewTransaction Route */}
        <Route path="/new-transaction" element={<NewTransaction />} />

        {/*transactions-history*/}
        <Route path = "/transactions-history" element={<TransactionHistory />} />

        {/*Edit-transaction*/}
        <Route path = "/edit-transaction" element={<EditTransaction />} />

        {/*Set-Budget*/}
        <Route path="/budget" element={<Budget />} />

        {/* Default Route (login page when accessing root) */}
        <Route path="/" element={<Login />} />
      </Routes>
    </Router>
  );
};

export default App;