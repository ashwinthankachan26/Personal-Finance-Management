import React from "react";
import { PieChart, Pie, Tooltip, Cell, Legend } from "recharts";

const data = [
  { name: "Food", value: 3500 },
  { name: "Household", value: 1540 },
  { name: "Clothing", value: 2000 },
  { name: "Healthcare", value: 1000 },
];

const COLORS = ["#f87171", "#60a5fa", "#fbbf24", "#34d399"];

const ExpenseChart = () => {
  return (
    <div className="chart-container">
      <h3>Expense Distribution</h3>
      <PieChart width={300} height={300}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default ExpenseChart;
