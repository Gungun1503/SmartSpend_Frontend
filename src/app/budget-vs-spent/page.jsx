"use client";
import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import axios from "axios";
import { useAuth } from "@/context";
import { useRouter } from "next/navigation";

export default function BudgetVsSpentPage() {
    const router = useRouter();
  const { token } = useAuth();
  const [data, setData] = useState([]);

useEffect(() => {
  if (token) {
    axios
      .get("http://localhost:8081/api/budget/yearly-vs-spent", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        //  console.log("API Data:", res.data.data); // check this in console
        setData(res.data); // assuming ApiResponse { success, message, data }
      })
      .catch((err) => console.error(err));
  } else {
    router.push("/auth/login");
  }
}, [token]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Budget vs Spent (Yearly)</h1>
      <div className="bg-white p-4 rounded-xl shadow-md">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="budget" stroke="#8884d8" strokeWidth={2} />
            <Line type="monotone" dataKey="spent" stroke="#82ca9d" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
