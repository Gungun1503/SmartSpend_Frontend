"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "@/context"; 
import toast from "react-hot-toast";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AddBudgetPage() {
  const router = useRouter();
  const { token } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    category: "",
    amount: "",
    month: "",
    year: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return toast.error("Please log in");

    try {
      await axios.post(
        "http://localhost:8081/api/budget",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Budget saved successfully!");
      setForm({ category: "", amount: "", month: "", year: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Error saving budget");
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
          <Link href="/budget/summary" className="py-2 px-4 hover:text-purple-700">BudgetSummary</Link>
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


    {/* This is to save budget */}
    <div className="max-w-lg mx-auto p-6 bg-white shadow rounded-lg mt-8">
      <h1 className="text-2xl font-bold mb-4">Add / Update Budget</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className="w-full border p-2 rounded" required />
        <input name="amount" type="number" value={form.amount} onChange={handleChange} placeholder="Amount" className="w-full border p-2 rounded" required />
        <input name="month" type="number" value={form.month} onChange={handleChange} placeholder="Month (1-12)" className="w-full border p-2 rounded" required />
        <input name="year" type="number" value={form.year} onChange={handleChange} placeholder="Year" className="w-full border p-2 rounded" required />
        <button type="submit" className="w-full bg-yellow-500 text-white p-2 rounded hover:bg-yellow-600">
          Save Budget
        </button>
      </form>
    </div>
    </main>
  );
}
