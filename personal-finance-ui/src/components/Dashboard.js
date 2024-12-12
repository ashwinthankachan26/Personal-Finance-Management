import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import StatisticsCards from "./StatisticsCards";
import ExpenseChart from "./ExpenseChart";
import BudgetChart from "./BudgetChart";

const Dashboard = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Header selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
        <div className="statistics-section">
          <StatisticsCards selectedDate={selectedDate} />
        </div>
        <div className="charts-section">
          <div className="chart-container">
            <ExpenseChart selectedDate={selectedDate} />
          </div>
          <div className="chart-container">
            <BudgetChart selectedDate={selectedDate} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

