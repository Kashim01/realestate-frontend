import React, { useState } from "react";
import api from "../services/api"; 

function RequestAgent() {
  const [message, setMessage] = useState("");

  const handleRequest = async () => {
    try {
      const res = await api.post("/Agent/RequestAgentRole");
      setMessage(res.data);
    } catch (error) {
      console.error(error);
      setMessage(
        error.response?.data || "❌ Failed to send request. Try again."
      );
    }
  };

  return (
    <div className="container mt-5 text-center">
      <h2>Become an Agent</h2>
      <p>Click below to request admin approval to become an agent.</p>
      <button onClick={handleRequest} className="btn btn-warning">
        Request Agent Role
      </button>

      {message && <p className="mt-3">{message}</p>}
    </div>
  );
}

export default RequestAgent;
