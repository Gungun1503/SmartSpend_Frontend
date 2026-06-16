"use client";

import { useState } from "react";

export default function AIPage() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  const generateInsight = async () => {
  const token = localStorage.getItem("token");

  console.log("TOKEN:", token);

  try {
    const res = await fetch("http://localhost:8081/api/ai/insight", {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
        "Authorization": `Bearer ${token}`
      },
      body: prompt
    });

    console.log("STATUS:", res.status);

    const data = await res.text();

    console.log("RESPONSE:", data);

    setResponse(data);
  } catch (error) {
    console.error("ERROR:", error);
  }
};

  return (
    <div style={{ padding: "20px" }}>
      <h1>AI Financial Insights</h1>

      <textarea
        rows={6}
        cols={60}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your financial details..."
      />

      <br />
      <br />

      <button onClick={generateInsight}>
        Generate Insight
      </button>

      <br />
      <br />

      <div>
        <h3>AI Response:</h3>
        <p>{response}</p>
      </div>
    </div>
  );
}