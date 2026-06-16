"use client"
import { useAuth } from '@/context';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
function ViewComponent() {
  const [expense,setExpense] = useState([]);
  const [loading,setLoading] = useState(true);
  const {token} = useAuth();
  const router = useRouter();

  const fetchExpense = async()=>{
    const loadingToast = toast.loading("Fetching the data...");
    try {
      const response = await axios.get("http://localhost:8081/api/expense",{
        headers:{
          Authorization:`Bearer ${token}`
        }
      });
      setExpense(response.data.data);
      toast.success("Response Loaded Successfully");
    } catch (error) {
      toast.error("Something went wrong in fetching the data",error);
      console.log(error);  
    }finally{
      toast.dismiss(loadingToast);
      setLoading(false);
    }
  }

  useEffect(()=>{
    if(!token){
      router.push("/auth/login")
    }
    fetchExpense();
  },[token]);
  return (
     <div className="max-w-5xl mx-auto p-6 mt-8 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-6 text-center">Your Expenses</h1>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : expense.length === 0 ? (
        <p className="text-center text-gray-500">No expenses found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 border">#</th>
                <th className="py-2 px-4 border">Id</th>
                <th className="py-2 px-4 border">Name</th>
                <th className="py-2 px-4 border">Category</th>
                <th className="py-2 px-4 border">Description</th>
                <th className="py-2 px-4 border">Amount</th>
                <th className="py-2 px-4 border">Date</th>
              </tr>
            </thead>
            <tbody>
              {expense.map((item, index) => (
                <tr key={item.id} className="text-center hover:bg-gray-50">
                  <td className="py-2 px-4 border">{index + 1}</td>
                  <td className="py-2 px-4 border">{item.id}</td>
                  <td className="py-2 px-4 border">{item.expenseName}</td>
                  <td className="py-2 px-4 border">{item.category}</td>
                  <td className="py-2 px-4 border">{item.description}</td>
                  <td className="py-2 px-4 border">₹{item.amount}</td>
                  <td className="py-2 px-4 border">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default ViewComponent