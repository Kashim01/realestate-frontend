import React, { useState } from "react";
import api from "../services/api"; // your axios instance

function CreateAgent() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
  });
  const [response, setResponse] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResponse(null);

    try {
      const res = await api.post("/Agent/create-agent", formData);
      setResponse(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data || "Something went wrong");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Create New Agent</h2>
      <form onSubmit={handleSubmit} className="mt-3">
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Address</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Create Agent
        </button>
      </form>

      {error && <div className="alert alert-danger mt-3">{error}</div>}

      {response && (
        <div className="alert alert-success mt-3">
          <h5>{response.message}</h5>
          <p><strong>Name:</strong> {response.fullName || response.newUser?.fullName}</p>
          <p><strong>Email:</strong> {response.email || response.newUser?.email}</p>
          <p><strong>Agent Code:</strong> {response.agentCode || response.newUser?.agentCode}</p>
          {response.password && (
            <p><strong>Temp Password:</strong> {response.password}</p>
          )}
        </div>
      )}
    </div>
  );
}

export default CreateAgent;
