"use client"
import { useAuth } from '@/context';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
function AddComponent() {
  
  const router = useRouter();
  const {token} = useAuth();

  const categories = ["Food", "Transport", "Health", "Bills", "Shopping", "Education", "Other"];

  const [addData,setAddData] = useState({
    expenseName:"",
    category:"",
    description:"",
    amount:""
  });

  const handleChange = (e)=>{
    setAddData({...addData,[e.target.name]:e.target.value});
  }

  const handleSubmit = async(e)=>{
      e.preventDefault();
      try{
        const response = await axios.post("http://localhost:8081/api/expense",addData,{
          headers:{
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          }});

        const data = response.data;
        toast.success(data.message);
        setAddData({
            expenseName: "",
            category: "",
            description: "",
            amount: ""
          });
          router.push("/expense");
      }catch(error){
        toast.error('Something wen wrong',error);
        console.log(error);
        
      }
  }

  useEffect(()=>{
    if(!token){
      router.push("/auth/login");
    }
  },[token]);


  return (
    <div className="max-w-xl mx-auto p-6 mt-8 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4 text-center">Add New Expense</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          name="expenseName"
          value={addData.expenseName}
          onChange={handleChange}
          placeholder="Expense Name"
          className="w-full border border-gray-300 px-4 py-2 rounded"
          required
        />
       <select
          name="category"
          className="w-full border border-gray-300 px-4 py-2 rounded"
          value={addData.category}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Category --</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <input
          type="text"
          name="description"
          value={addData.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full border border-gray-300 px-4 py-2 rounded"
        />
        <input
          type="number"
          name="amount"
          value={addData.amount}
          onChange={handleChange}
          placeholder="Amount"
          className="w-full border border-gray-300 px-4 py-2 rounded"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Add Expense
        </button>
      </form>
    </div>
  )
}

export default AddComponent;