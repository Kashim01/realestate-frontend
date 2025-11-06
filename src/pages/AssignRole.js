import React, { useState } from "react";
import { assignRole } from "../services/api";  // Adjust path as needed

function AssignRole() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [phoneNumber, setPhoneNumber] = useState(""); // Phone number required if assigning Agent role

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await assignRole(email, role, phoneNumber);
      alert("Role assigned successfully!");
      setEmail("");
      setRole("");
      setPhoneNumber("");
    } catch (error) {
      console.error(error);
      alert("Failed to assign role");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Assign Role</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="User Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="form-control mb-3"
          required
        />
        <input
          placeholder="Role (e.g. Admin, Agent)"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="form-control mb-3"
          required
        />
        {role.toLowerCase() === "agent" && (
          <input
            placeholder="Phone Number (required for Agent)"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="form-control mb-3"
            required
          />
        )}
        <button type="submit" className="btn btn-primary">
          Assign
        </button>
      </form>
    </div>
  );
}

export default AssignRole;
