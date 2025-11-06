import React, { useState } from "react";
import { Container, Form, Button, Card, Spinner, Alert } from "react-bootstrap";
import { getAgentByCode } from "../services/api";

const GetAgentByCode = () => {
  const [agentCode, setAgentCode] = useState("");
  const [agent, setAgent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setAgent(null);

    try {
      const response = await getAgentByCode(agentCode);
      setAgent(response.data);
    } catch (err) {
      console.error("Error fetching agent:", err);
      if (err.response && err.response.status === 404)
        setError("Agent not found.");
      else setError("Failed to fetch agent details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4 fw-bold">Search Agent by Code</h2>

      <Form onSubmit={handleSearch} className="d-flex gap-3 justify-content-center mb-4">
        <Form.Control
          type="text"
          placeholder="Enter Agent Code"
          value={agentCode}
          onChange={(e) => setAgentCode(e.target.value)}
          style={{ maxWidth: "300px" }}
        />
        <Button type="submit" variant="primary">
          Search
        </Button>
      </Form>

      {loading && (
        <div className="text-center my-4">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {agent && (
        <Card className="shadow-sm mx-auto" style={{ maxWidth: "500px" }}>
          <Card.Body>
            <Card.Title className="fw-bold text-center mb-3">Agent Details</Card.Title>
            <Card.Text><strong>Full Name:</strong> {agent.fullName}</Card.Text>
            <Card.Text><strong>Email:</strong> {agent.email}</Card.Text>
            <Card.Text><strong>Agent Code:</strong> {agent.agentCode}</Card.Text>
            <Card.Text><strong>Address:</strong> {agent.address}</Card.Text>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default GetAgentByCode;
