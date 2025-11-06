import React, { useEffect, useState } from "react";
import api from "../services/api";
import { Card, Container, Row, Col } from "react-bootstrap";

const AgentList = () => {
  const [agents, setAgents] = useState([]);

  useEffect(() => {
    api.get("/Agent/list")
      .then((res) => setAgents(res.data))
      .catch((err) => console.error("Error loading agents:", err));
  }, []);

  return (
    <Container className="my-4">
      <h3 className="text-center mb-3">Our Agents</h3>
      <Row>
        {agents.length ? (
          agents.map((agent, index) => (
            <Col md={4} key={index} className="mb-3">
              <Card>
                <Card.Body>
                  <Card.Title>{agent.fullName}</Card.Title>
                  <Card.Subtitle>{agent.email}</Card.Subtitle>
                  <Card.Text>Agent Code: {agent.agentCode}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <p className="text-center">No agents found.</p>
        )}
      </Row>
    </Container>
  );
};

export default AgentList;
