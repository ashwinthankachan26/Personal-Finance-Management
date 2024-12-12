import React, { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, Cell } from "recharts";
import { MenuItem, Select, FormControl, InputLabel } from "@mui/material";
import axios from "axios";

const BudgetChart = ({ selectedDate }) => {
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(""); // Initialize as empty
  const [chartData, setChartData] = useState([]);
  const [transactions, setTransactions] = useState([]);

  // Fetch budgets from the backend
  useEffect(() => {
    const fetchBudgetsAndTransactions = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user || !user.userId) return;

      const userId = user.userId;

      try {
        const budgetsResponse = await axios.get(`http://localhost:8080/budgets/user/${userId}`);
        const transactionsResponse = await axios.get(`http://localhost:8080/transactions/user/${userId}`);

        setBudgets(budgetsResponse.data);
        setTransactions(transactionsResponse.data);

        const uniqueCategories = [...new Set(budgetsResponse.data.map((budget) => budget.category))];
        setCategories(uniqueCategories);

        if (uniqueCategories.length > 0) setSelectedCategory(uniqueCategories[0]);
      } catch (err) {
        console.error("Error fetching budgets or transactions:", err);
      }
    };

    fetchBudgetsAndTransactions();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      const filteredTransactions = transactions.filter((transaction) => {
        const transactionDate = new Date(transaction.date);
        return (
          transaction.category === selectedCategory &&
          transactionDate.getFullYear() === selectedDate.getFullYear() &&
          transactionDate.getMonth() === selectedDate.getMonth()
        );
      });

      const budget = budgets.find((b) => b.category === selectedCategory);
      const spent = filteredTransactions.reduce((sum, transaction) => sum + transaction.amount, 0);
      const remaining = Math.max((budget?.limitAmount || 0) - spent, 0);

      setChartData([
        { name: "Spent", value: spent },
        { name: "Remaining", value: remaining },
      ]);
    }
  }, [selectedCategory, selectedDate, budgets, transactions]);

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  return (
    <div className="chart-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>Budget Utilization</h3>
        <FormControl style={{ width: "200px" }}>
          <Select
            value={selectedCategory}
            onChange={handleCategoryChange}
            disabled={categories.length === 0}
          >
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
      {selectedCategory ? (
        <BarChart
          width={500}
          height={400}
          data={chartData}
          margin={{ top: 30, right: 30, left: 20, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar
            dataKey="value"
            isAnimationActive={false}
            label={{ position: "top" }}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.name === "Spent" ? "#ef4444" : "#34d399"} />
            ))}
          </Bar>
        </BarChart>
      ) : (
        <p>Please select a category to view the chart.</p>
      )}
    </div>
  );
};

export default BudgetChart;
