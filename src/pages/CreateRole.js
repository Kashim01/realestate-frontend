import React, { useState, useContext } from "react";
import { createRole } from "../services/api";
import { AuthContext } from "../context/AuthContext";

function CreateRole() {
  const { role: contextRole } = useContext(AuthContext);
  const [roleName, setRoleName] = useState("");
  const [message, setMessage] = useState("");

  // Determine user role from context or localStorage fallback
  const role = contextRole || localStorage.getItem("role");
  const isAdmin = role === "Admin";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!roleName.trim()) {
      setMessage("❌ Role name is required!");
      return;
    }

    try {
      const res = await createRole(roleName);
      setMessage(`✅ ${res.data}`);
      setRoleName("");
    } catch (error) {
      console.error("CreateRole error:", error);
      setMessage(
        error.response?.data
          ? `❌ ${error.response.data}`
          : "❌ Failed to create role. Check your permissions or API."
      );
    }
  };

  if (!isAdmin) {
    return (
      <div className="container mt-5">
        <h4>🚫 Access Denied</h4>
        <p>Only admins can create roles.</p>
      </div>
    );
  }

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h2>Create New Role</h2>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          type="text"
          value={roleName}
          onChange={(e) => setRoleName(e.target.value)}
          placeholder="Enter role name (e.g., Agent)"
          autoFocus
        />
        <button className="btn btn-primary" type="submit" disabled={!roleName.trim()}>
          Create Role
        </button>
      </form>
      {message && <div className="mt-3 alert alert-info">{message}</div>}
    </div>
  );
}

export default CreateRole;
