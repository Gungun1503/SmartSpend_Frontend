"use client"
import { useAuth } from '@/context';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';
import React, { useEffect, useState } from 'react'
function DeleteComponent() {
    const {token} = useAuth();
    const router = useRouter();
    const [id,setId] = useState(0);

  const handleSubmit = async(e)=>{
      e.preventDefault();
      try{
        const response = await axios.delete(`http://localhost:8081/api/expense/${id}`,{
          headers:{
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          }});

        const data = response.data;
        toast.success(data.message);
        router.push("/expense");
      }catch(error){
        toast.error("Cannot delete...",error);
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
      <h1 className="text-2xl font-bold mb-4 text-center">Delete Old Expense</h1>
      <h2 className="text-2xl font-bold mb-4 text-center">You can get id from view expense</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="number"
          name="id"
          value={id}
          onChange={(e)=>setId(e.target.value)}
          placeholder="Expense ID"
          className="w-full border border-gray-300 px-4 py-2 rounded"
          required
        />
        
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Delete Expense
        </button>
      </form>
    </div>
  )
}


export default DeleteComponent