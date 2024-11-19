import React from "react";
import { RadialBarChart, RadialBar, Legend } from "recharts";

const data = [
  {
    name: "Spent",
    value: 8540,
    fill: "#ef4444",
  },
  {
    name: "Remaining",
    value: 1460,
    fill: "#34d399",
  },
];

const BudgetChart = () => {
  return (
    <div className="chart-container">
      <h3>Budget Utilization</h3>
      <RadialBarChart
        width={300}
        height={300}
        innerRadius="40%"
        outerRadius="100%"
        barSize={10}
        data={data}
      >
        <RadialBar
          minAngle={15}
          label={{ position: "insideStart", fill: "#fff" }}
          background
          clockWise
          dataKey="value"
        />
        <Legend />
      </RadialBarChart>
    </div>
  );
};

export default BudgetChart;
