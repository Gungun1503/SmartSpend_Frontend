"use client"
import React, { useEffect,useState } from 'react'
import Link from 'next/link';
import { useAuth } from "@/context";
import { useRouter } from 'next/navigation';
import { Menu, X } from "lucide-react";
function ExpenseComponent() {
  const router = useRouter();
  const {token,logout,user} = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const handleLogout = ()=>{
    logout();
    router.push('/');
  }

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
          <Link href="/budget" className="py-2 px-4 hover:text-purple-700">Budget</Link>
          <Link href="/contact" className="py-2 px-4 hover:text-purple-700">Contact us</Link>
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden lg:flex items-center">
          {!token ? (
            <>
              <Link href="/auth/login" className="px-4 py-2 border border-purple-600 text-purple-900 rounded-lg hover:bg-indigo-50 transition">Log In</Link>
              <Link href="/auth/register" className="px-4 py-2 border border-purple-600 text-purple-900 rounded-lg hover:bg-indigo-50 transition ml-2">Sign Up</Link>
            </>
          ) : (
            <button
              className="px-4 py-2 border border-purple-600 text-purple-900 rounded-lg hover:bg-indigo-50 transition"
              onClick={logout}
            >
              Logout
            </button>
          )}
        </div>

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
            <Link href="/budget" className="py-3 px-6 hover:bg-gray-100" onClick={() => setMenuOpen(false)}>Budget</Link>
            <Link href="/contact" className="py-3 px-6 hover:bg-gray-100" onClick={() => setMenuOpen(false)}>Contact us</Link>

            {!token ? (
              <>
                <Link href="/auth/login" className="py-3 px-6 hover:bg-gray-100" onClick={() => setMenuOpen(false)}>Log In</Link>
                <Link href="/auth/register" className="py-3 px-6 hover:bg-gray-100" onClick={() => setMenuOpen(false)}>Sign Up</Link>
              </>
            ) : (
              <button
                className="text-left py-3 px-6 hover:bg-gray-100"
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                }}
              >
                Logout
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
      <div className='flex flex-col gap-3'>
      <div className='flex justify-around gap-4 px-4 flex-wrap'>
  <div className="bg-white rounded-lg shadow p-6 text-center hover:shadow-lg transition w-[300px]">
    <h2 className="text-xl font-semibold mb-2">Add Expense</h2>
    <p className="text-gray-600 mb-4">Add your records</p>
    <Link
      href="/expense/add"
      className="inline-block px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
    >
      Add
    </Link>
  </div>

  <div className="bg-white rounded-lg shadow p-6 text-center hover:shadow-lg transition w-[300px]">
    <h2 className="text-xl font-semibold mb-2">View Expenses</h2>
    <p className="text-gray-600 mb-4">See your past expense entries</p>
    <Link
      href="/expense/view"
      className="inline-block px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
    >
      View
    </Link>
  </div>
</div>

<div className='flex justify-around gap-4 px-4 flex-wrap mt-6'>
  <div className="bg-white rounded-lg shadow p-6 text-center hover:shadow-lg transition w-[300px]">
    <h2 className="text-xl font-semibold mb-2">Edit Expense</h2>
    <p className="text-gray-600 mb-4">Update your existing records</p>
    <Link
      href="/expense/update"
      className="inline-block px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
    >
      Edit
    </Link>
  </div>

  <div className="bg-white rounded-lg shadow p-6 text-center hover:shadow-lg transition w-[300px]">
    <h2 className="text-xl font-semibold mb-2">Delete Expense</h2>
    <p className="text-gray-600 mb-4">Remove an expense entry</p>
    <Link
      href="/expense/delete"
      className="inline-block px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
    >
      Delete
    </Link>
  </div>
</div>
</div>
    </main>
      
  )
}

export default ExpenseComponent;