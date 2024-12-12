import React, { useEffect, useState } from "react";
import { PieChart, Pie, Tooltip, Cell, Legend } from "recharts";
import axios from "axios";

const COLORS = ["#f87171", "#60a5fa", "#fbbf24", "#34d399"];

const ExpenseChart = ({ selectedDate }) => {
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
        const response = await axios.get(`http://localhost:8080/transactions/user/${userID}`);
        const transactions = response.data;

        // Filter transactions by selected month and year
        const filteredTransactions = transactions.filter((transaction) => {
          const transactionDate = new Date(transaction.date);
          return (
            transactionDate.getFullYear() === selectedDate.getFullYear() &&
            transactionDate.getMonth() === selectedDate.getMonth()
          );
        });

        // Group debit transactions by category
        const groupedData = filteredTransactions.reduce((acc, transaction) => {
          if (transaction.type === "Debit") {
            const category = transaction.category || "Other";
            const amount = transaction.amount;

            if (!acc[category]) {
              acc[category] = { name: category, value: 0 };
            }

            acc[category].value += amount;
          }
          return acc;
        }, {});

        setData(Object.values(groupedData));
      } catch (err) {
        console.error("Error fetching transactions:", err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [selectedDate]);


  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="chart-container">
      <h3>Expense Distribution</h3>
      <PieChart width={350} height={400}>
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
