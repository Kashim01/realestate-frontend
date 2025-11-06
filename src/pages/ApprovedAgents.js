import React, { useEffect, useState } from "react";
import { Table, Button, Spinner, Alert, Container } from "react-bootstrap";
import { getApprovedAgents } from "../services/api";


const ApprovedAgents = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchApprovedAgents = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getApprovedAgents(); // ✅ Call helper API
      setAgents(response.data);
    } catch (err) {
      console.error("Error fetching approved agents:", err);
      setError("Failed to load approved agents. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApprovedAgents();
  }, []);

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4 fw-bold">Approved Agents</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      <div className="d-flex justify-content-end mb-3">
        <Button onClick={fetchApprovedAgents} variant="primary">
          Refresh List
        </Button>
      </div>

      {loading ? (
        <div className="text-center my-5">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        <Table striped bordered hover responsive>
          <thead className="table-dark text-center">
            <tr>
              <th>Full Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Agent Code</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {agents.length > 0 ? (
              agents.map((agent) => (
                <tr key={agent.id}>
                  <td>{agent.fullName || "N/A"}</td>
                  <td>{agent.email}</td>
                  <td>{agent.phoneNumber || "N/A"}</td>
                  <td>{agent.agentCode || "—"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center text-muted py-3">
                  No approved agents found.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default ApprovedAgents;
