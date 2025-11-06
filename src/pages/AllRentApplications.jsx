// src/pages/AllRentApplications.jsx
import React, { useEffect, useState } from "react";
import { getAllRentApplications } from "../services/api";

function AllRentApplications() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllRentApplications()
      .then(res => setRequests(res.data))
      .catch(() => setRequests([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading rent applications...</p>;
  if (requests.length === 0) return <p>No rent requests found.</p>;

  return (
    <div style={{overflowX:"auto"}}>
      <h3>All Rent Applications</h3>
      <table style={{width:"100%", borderCollapse:"collapse"}}>
        <thead>
          <tr>
            <th>Property</th>
            <th>User</th>
            <th>Status</th>
            <th>Agent Response</th>
            <th>Applied On</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(r => (
            <tr key={r.id}>
              <td>{r.propertyTitle}</td>
              <td>{r.userName}</td>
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
export default AllRentApplications;
