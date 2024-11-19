import React from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatisticsCards from "./components/StatisticsCards";
import ExpenseChart from "./components/ExpenseChart";
import BudgetChart from "./components/BudgetChart";

import "./styles/App.css";

function App() {
  return (
    <div className="app">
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
    </div>
  );
}

export default App;