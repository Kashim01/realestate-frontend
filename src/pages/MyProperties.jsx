import React, { useEffect, useState } from "react";
import { Card, Spinner, Container, Alert, Row, Col } from "react-bootstrap";
import { getMyAgentProperties } from "../services/api"; // << Use the api method

const MyProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyProperties = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getMyAgentProperties();
        setProperties(res.data);
      } catch (err) {
        setError("Failed to load your properties.");
      } finally {
        setLoading(false);
      }
    };
    fetchMyProperties();
  }, []);

  if (loading)
    return <Container className="text-center my-5"><Spinner animation="border" /></Container>;
  if (error)
    return <Container className="mt-5"><Alert variant="danger">{error}</Alert></Container>;

  return (
    <Container className="my-5">
      <h2 className="mb-4 text-center fw-bold">My Properties</h2>
      <Row>
        {properties.map(property => (
          <Col md={4} sm={6} xs={12} key={property.id} className="mb-4">
            <Card className="shadow-sm h-100">
              <Card.Img
                variant="top"
                src={property.images && property.images.length > 0
                  ? property.images[0]
                  : "https://via.placeholder.com/400x250?text=No+Image"}
                alt={property.title}
                style={{ height: "240px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>{property.title}</Card.Title>
                <Card.Text>{property.description}</Card.Text>
                <Card.Text>
                  <strong>Type:</strong> {property.type}<br />
                  <strong>City:</strong> {property.city}, {property.state}<br />
                  <strong>Price:</strong> ₹{property.price.toLocaleString()}<br />
                  <strong>Status:</strong> {property.isAvailable ? "Available" : "Not Available"}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
        {properties.length === 0 && <p className="text-center text-muted">No properties uploaded yet.</p>}
      </Row>
    </Container>
  );
};

export default MyProperties;
