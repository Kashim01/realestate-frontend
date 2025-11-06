// src/pages/MyRentApplications.jsx
import React, { useEffect, useState } from "react";
import { getMyRentApplications } from "../services/api";

function MyRentApplications() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyRentApplications()
      .then(res => setRequests(res.data))
      .catch(() => setRequests([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading your rent applications...</p>;
  if (requests.length === 0) return <p>No rent applications found.</p>;

  return (
    <div style={{overflowX:"auto"}}>
      <h3>My Rent Applications</h3>
      <table style={{width:"100%", borderCollapse:"collapse"}}>
        <thead>
          <tr>
            <th>Property</th>
            <th>Status</th>
            <th>Agent Response</th>
            <th>Applied On</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(r => (
            <tr key={r.id}>
              <td>{r.propertyTitle}</td>
              <td>{r.status}</td>
              <td>{r.agentResponse || "-"}</td>
              <td>{new Date(r.applicationDate).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default MyRentApplications;
