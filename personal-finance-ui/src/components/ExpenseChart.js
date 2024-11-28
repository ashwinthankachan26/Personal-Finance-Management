import React, { useEffect, useState } from "react";
import { PieChart, Pie, Tooltip, Cell, Legend } from "recharts";

const COLORS = ["#f87171", "#60a5fa", "#fbbf24", "#34d399"];

const ExpenseChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user || !user.userId) {
        setError("User not logged in");
        setLoading(false);
        return;
      }

      const userID = user.userId;

      try {
        const response = await fetch(`/transactions/user/${userID}`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        console.log("Raw response:", response);

        if (!response.ok) {
          const errorText = await response.text();
          console.error("Error response body:", errorText);
          throw new Error(`Failed to fetch transactions: ${errorText}`);
        }

        const transactions = await response.json();
        console.log("Fetched transactions:", transactions);

        const groupedData = transactions.reduce((acc, transaction) => {
          const category = transaction.category || "Other";
          const amount = transaction.amount;

          if (!acc[category]) {
            acc[category] = { name: category, value: 0 };
          }
          acc[category].value += amount;

          return acc;
        }, {});

        setData(Object.values(groupedData));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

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
