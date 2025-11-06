import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card } from "react-bootstrap";

const Agents = () => {
  const [agents, setAgents] = useState([]);

  useEffect(() => {
    axios
  .get(`${process.env.REACT_APP_API_URL}/Agent/list`)
  .then((res) => setAgents(res.data))
  .catch((err) => console.error("Error fetching agents:", err));
  }, []);

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Meet Our Agents</h2>
      <Row>
        {agents.length > 0 ? (
          agents.map((agent) => (
            <Col md={4} sm={6} key={agent.id} className="mb-4">
              <Card className="shadow-sm border-0">
                <Card.Body className="text-center">
                  <Card.Title>{agent.fullName}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">
                    Agent Code: {agent.agentCode}
                  </Card.Subtitle>
                  <Card.Text>
                    <strong>📞 Phone:</strong> {agent.phoneNumber}
                    <br />
                    <strong>✉️ Email:</strong> {agent.email}
                  </Card.Text>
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

export default Agents;
