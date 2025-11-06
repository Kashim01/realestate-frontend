import React, { useEffect, useState } from "react";
import { Spinner, Alert, Container, Button, Row, Col, Card } from "react-bootstrap";
import { getAllAgents } from "../services/api";
import { useLocation } from "react-router-dom";

const HERO_IMAGE = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1050&q=80";
const DEFAULT_IMAGE_URL = "https://via.placeholder.com/250x250?text=Profile"; // fallback

const AgentsList = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const location = useLocation();

  const fetchAgents = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getAllAgents();
      setAgents(response.data);
    } catch (err) {
      setError("Failed to load agents. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, [location.key]);

  // Handler for broken images
  const handleImgError = (e) => {
    e.target.onerror = null;
    e.target.src = DEFAULT_IMAGE_URL;
  };

  return (
    <div>
      {/* Hero with overlay */}
      <div
        style={{
          width: "100%",
          minHeight: 320,
          background: `url(${HERO_IMAGE}) center/cover no-repeat`,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            left: 0,
            top: 0,
            background: "rgba(20,20,20,0.48)",
          }}
        ></div>
        <h1
          style={{
            position: "relative",
            color: "#fff",
            fontWeight: 700,
            fontSize: "2.5rem",
            zIndex: 2,
            textShadow: "0 2px 8px #0006",
          }}
        >
          Agents
        </h1>
      </div>

      <Container>
        <h2 className="text-center my-4 fw-bold">Our Professional Agents</h2>
        {error && <Alert variant="danger">{error}</Alert>}
        <div className="d-flex justify-content-end mb-3">
          <Button onClick={fetchAgents} variant="primary">
            Refresh List
          </Button>
        </div>

        {loading ? (
          <div className="text-center my-5">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : (
          <Row className="mb-4">
            {agents.length === 0 && (
              <Col>
                <p className="text-center text-muted">No agents found.</p>
              </Col>
            )}
            {agents.map((agent, idx) => (
              <Col md={3} sm={6} xs={12} key={idx} className="mb-4">
                <Card className="shadow text-center h-100">
                  <Card.Img
                    variant="top"
                    src={
                      agent.profileImageUrl
                        ? `${agent.profileImageUrl}?t=${new Date().getTime()}`
                        : DEFAULT_IMAGE_URL
                    }
                    onError={handleImgError}
                    style={{
                      width: "100%",
                      height: "250px",
                      objectFit: "cover",
                      borderTopLeftRadius: "0.5rem",
                      borderTopRightRadius: "0.5rem",
                    }}
                    alt={agent.fullName}
                  />
                  <Card.Body>
                    <Card.Title>{agent.fullName || "N/A"}</Card.Title>
                    <Card.Subtitle
                      className="mb-2 text-muted"
                      style={{ textTransform: "uppercase", fontSize: "0.85rem" }}
                    >
                      {agent.agentCode ? `AGENT #${agent.agentCode}` : ""}
                    </Card.Subtitle>
                    <Card.Text style={{ minHeight: 48 }} className="text-muted">
                      {agent.bio || "Professional agent at your service."}
                    </Card.Text>
                    <Card.Text className="mb-0" style={{ fontSize: 14 }}>
                      <span style={{ fontWeight: 500 }}>Email:</span> {agent.email}
                    </Card.Text>
                    <Card.Text style={{ fontSize: 14, marginBottom: 4 }}>
                      <span style={{ fontWeight: 500 }}>Phone:</span> {agent.phoneNumber || "N/A"}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default AgentsList;
