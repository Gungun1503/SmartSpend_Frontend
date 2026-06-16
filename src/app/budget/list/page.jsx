"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "@/context";
import toast from "react-hot-toast";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BudgetListPage() {
  const router = useRouter();
  const { token } = useAuth();
  const [budgets, setBudgets] = useState([]);
  const [filters, setFilters] = useState({ month: "", year: "" });
  const [menuOpen, setMenuOpen] = useState(false);

  const fetchBudgets = async () => {
    if (!token) return toast.error("Please log in");
    try {
      const res = await axios.get(
        `http://localhost:8081/api/budget?month=${filters.month}&year=${filters.year}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setBudgets(res.data.data);
    } catch (err) {
      toast.error("Error fetching budgets");
    }
  };

    useEffect(()=>{
      if(!token){
          router.push("/auth/login");
      }
    },[token]);

  return (
    <main>
                       <header className="h-24 sm:h-32 flex items-center bg-white shadow">
      <div className="container mx-auto px-6 sm:px-12 flex items-center justify-between">
        {/* Logo */}
        <div className="font-black text-blue-900 text-2xl flex items-start">
          SmartSpend
          <span className="w-3 h-3 rounded-full bg-purple-600 ml-2"></span>
        </div>

        {/* Desktop Nav */}
        <nav className="text-purple-900 text-lg hidden lg:flex items-center">
          <Link href="/" className="py-2 px-4 hover:text-purple-700">Home</Link>
          <Link href="/expense" className="py-2 px-4 hover:text-purple-700">Expense</Link>
          <Link href="/budget/list" className="py-2 px-4 hover:text-purple-700">ViewBudget</Link>
          <Link href="/budget/summary" className="py-2 px-4 hover:text-purple-700">BudgetSUmmary</Link>
        </nav>

       

        {/* Mobile Burger Button */}
        <button
          className="lg:hidden p-2 text-purple-900"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-md">
          <nav className="flex flex-col text-purple-900 text-lg">
            <Link href="/" className="py-3 px-6 hover:bg-gray-100" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link href="/expense" className="py-3 px-6 hover:bg-gray-100" onClick={() => setMenuOpen(false)}>Expense</Link>
            <Link href="/budget/list" className="py-3 px-6 hover:bg-gray-100" onClick={() => setMenuOpen(false)}>ViewBudget</Link>
            <Link href="/budget/summary" className="py-3 px-6 hover:bg-gray-100" onClick={() => setMenuOpen(false)}>BudgetSummary</Link>
          </nav>
        </div>
      )}
    </header>

 
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      <h1 className="text-xl sm:text-2xl font-bold mb-4">Budgets</h1>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          name="month"
          type="number"
          placeholder="Month"
          value={filters.month}
          onChange={(e) => setFilters({ ...filters, month: e.target.value })}
          className="border p-2 rounded w-full sm:w-auto"
        />
        <input
          name="year"
          type="number"
          placeholder="Year"
          value={filters.year}
          onChange={(e) => setFilters({ ...filters, year: e.target.value })}
          className="border p-2 rounded w-full sm:w-auto"
        />
        <button
          onClick={fetchBudgets}
          className="bg-blue-500 text-white px-4 py-2 rounded w-full sm:w-auto"
        >
          Fetch
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border text-sm sm:text-base">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">Category</th>
              <th className="p-2 border">Amount</th>
            </tr>
          </thead>
          <tbody>
            {budgets.map((b, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="p-2 border">{b.category}</td>
                <td className="p-2 border">{b.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
       </main>
  );
}
