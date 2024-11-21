import React from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatisticsCards from "./components/StatisticsCards";
import ExpenseChart from "./components/ExpenseChart";
import BudgetChart from "./components/BudgetChart";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import "./styles/App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
};

export default App;
