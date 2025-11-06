import React, { useEffect, useState } from "react";
import { getPendingRentApplications, respondToRentApplication } from "../services/api";

function PendingRentApplications() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [responseMsg, setResponseMsg] = useState("");

  useEffect(() => {
    getPendingRentApplications()
      .then(res => setRequests(res.data))
      .catch(() => setRequests([]))
      .finally(() => setLoading(false));
  }, []);

  const handleRespond = async (id, status, agentResponse) => {
    try {
      const res = await respondToRentApplication({
        rentApplicationId: id,
        status,
        agentResponse,
      });
      setResponseMsg(res.data?.Message || "Response submitted!");
      setRequests(res.data?.PendingRequests || []);
    } catch (err) {
      setResponseMsg(err.response?.data?.Message || "Failed to respond.");
    }
  };

  if (loading) return <p>Loading pending rent applications...</p>;
  if (requests.length === 0) return <p>No pending rent requests found.</p>;

  return (
    <div style={{overflowX:"auto"}}>
      <h3>Pending Rent Applications</h3>
      {responseMsg && <p>{responseMsg}</p>}
      <table style={{width:"100%", borderCollapse:"collapse"}}>
        <thead>
          <tr>
            <th>Property</th>
            <th>User</th>
            <th>Status</th>
            <th>Applied On</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(r => (
            <tr key={r.id}>
              <td>{r.propertyTitle}</td>
              <td>{r.userName}</td>
              <td>{r.status}</td>
              <td>{new Date(r.applicationDate).toLocaleString()}</td>
              <td>
                <button onClick={() => handleRespond(r.id, "Approved", "Approved!")}>
                  Approve
                </button>
                <button onClick={() => handleRespond(r.id, "Rejected", "Rejected due to ...")}>
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default PendingRentApplications;
