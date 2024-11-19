import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatisticsCards from "./components/StatisticsCards";
import ExpenseChart from "./components/ExpenseChart";
import BudgetChart from "./components/BudgetChart";
import Login from "./components/Login";

import "./styles/App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Track login status

  return (
    <Router>
      <div className="app">
        {isLoggedIn ? (
          <>
            <Sidebar />
            <div className="main-content">
              <Header />
              <StatisticsCards />
              <div className="charts-section">
                <div className="chart-container">
                  <ExpenseChart />
                </div>
                <div className="chart-container">
                  <BudgetChart />
                </div>
              </div>
            </div>
          </>
        ) : (
          <Routes>
            <Route
              path="/"
              element={<Login setIsLoggedIn={setIsLoggedIn} />}
            />
          </Routes>
        )}
      </div>
    </Router>
  );
}

export default App;
