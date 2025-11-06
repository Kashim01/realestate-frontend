import React, { useState } from "react";
import { createAgent } from "../services/api"; // ✅ correct import

function CreateAgent() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("⚠️ Email is required!");
      return;
    }

    setLoading(true);
    try {
      const response = await createAgent({ email }); // ✅ use API helper
      alert(`✅ ${response.data.message}\nPassword: ${response.data.password}`);
      setEmail("");
    } catch (error) {
      console.error("Error creating agent:", error);
      if (error.response?.data) {
        alert(`❌ ${error.response.data}`);
      } else {
        alert("❌ Something went wrong!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="mb-4 text-center">Create New Agent</h2>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          type="email"
          placeholder="Enter agent email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button className="btn btn-primary w-100" type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Agent"}
        </button>
      </form>
    </div>
  );
}

export default CreateAgent;
