import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import StatisticsCards from "./StatisticsCards";
import ExpenseChart from "./ExpenseChart";
import BudgetChart from "./BudgetChart";

const Dashboard = () => {
    return (
        <div className="dashboard-container">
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
};

export default Dashboard;
