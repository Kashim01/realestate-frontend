import React, { useState } from "react";
import api from "../services/api";

const AdminPanel = () => {
  const [agentData, setAgentData] = useState({
    fullName: "",
    email: "",
    password: "",
    address: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setAgentData({ ...agentData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/Auth/create-agent", agentData);
      setMessage(`✅ ${res.data.message}`);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to create agent");
    }
  };

  return (
    <div className="container my-4">
      <h2>Admin Panel - Create Agent</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          onChange={handleChange}
          className="form-control mb-2"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="form-control mb-2"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="form-control mb-2"
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          onChange={handleChange}
          className="form-control mb-2"
        />
        <button className="btn btn-primary" type="submit">
          Create Agent
        </button>
      </form>
      <p className="mt-2">{message}</p>
    </div>
  );
};

export default AdminPanel;
