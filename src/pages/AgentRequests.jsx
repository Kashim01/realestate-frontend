import React, { useEffect, useState } from "react";
import {
  getAgentRequests,
  getAllContactRequests,
  markRequestContacted,
} from "../services/api"; // Adjust the import path to your actual api.js

function AgentRequests({ userRole }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const fetchData = async () => {
      try {
        let response;
        if (userRole === "Admin") {
          response = await getAllContactRequests();
        } else if (userRole === "Agent") {
          response = await getAgentRequests();
        } else {
          setRequests([]);
          setLoading(false);
          return;
        }
        setRequests(response.data);
      } catch (err) {
        setError("Failed to load requests.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userRole]);

  const handleMarkContacted = async (id) => {
    try {
      await markRequestContacted(id);
      setRequests((prev) =>
        prev.map((req) =>
          req.id === id ? { ...req, contacted: true } : req
        )
      );
    } catch {
      alert("Failed to mark as contacted.");
    }
  };

  // Helper for robust date formatting
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const isoString = dateString.endsWith("Z") ? dateString : dateString + "Z";
    const dateObj = new Date(isoString);
    return isNaN(dateObj.getTime()) ? "" : dateObj.toLocaleString();
  };

  if (loading) return <p>Loading requests...</p>;
  if (error) return <p>{error}</p>;
  if (requests.length === 0) return <p>No requests found.</p>;

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>
              Property
            </th>
            <th
              style={{
                border: "1px solid #ddd",
                padding: "8px",
                width: "30%",
                minWidth: "250px",
              }}
            >
              Message
            </th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>
              User
            </th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>
              Agent
            </th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>
              Contacted
            </th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>
              Created At
            </th>
            {userRole === "Agent" && (
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>
                Action
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {requests.map((req) => (
            <tr key={req.id}>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                {req.propertyTitle}
              </td>
              <td
                style={{
                  border: "1px solid #ddd",
                  padding: "8px",
                  width: "30%",
                  minWidth: "250px",
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
              >
                {req.message}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                {req.userName}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                {req.agentName}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                {req.contacted ? "Yes" : "No"}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                {formatDate(req.createdAt)}
              </td>
              {userRole === "Agent" && (
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {!req.contacted && (
                    <button onClick={() => handleMarkContacted(req.id)}>
                      Mark Contacted
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AgentRequests;
