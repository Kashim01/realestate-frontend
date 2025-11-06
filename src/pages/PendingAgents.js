import React, { useEffect, useState } from "react";
import api from "../services/api"; 

function PendingAgents() {
  const [pending, setPending] = useState([]);

  const fetchPending = async () => {
    try {
      
      const res = await api.get("/Agent/PendingAgents");

      setPending(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleApprove = async (userId) => {
    try {
    
     await api.post(`/Agent/ApproveAgent/${userId}`);
      
      alert("✅ Agent approved!");
      fetchPending();
    } catch (error) {
      alert("❌ Failed to approve agent");
    }
  };

  const handleReject = async (userId) => {
    try {
      await api.post(`/Agent/RejectAgent/${userId}`);
      alert("❌ Request rejected");
      fetchPending();
    } catch (error) {
      alert("Error rejecting agent");
    }
  };

  useEffect(() => {
    fetchPending();
  }, []);

  return (
    <div className="container mt-5">
      <h2>Pending Agent Requests</h2>
      {pending.length === 0 ? (
        <p>No pending requests</p>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pending.map((agent) => (
              <tr key={agent.id}>
                <td>{agent.fullName}</td>
                <td>{agent.email}</td>
                <td>{agent.phoneNumber}</td>
                <td>
                  <button
                    onClick={() => handleApprove(agent.id)}
                    className="btn btn-success btn-sm me-2"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(agent.id)}
                    className="btn btn-danger btn-sm"
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PendingAgents;
