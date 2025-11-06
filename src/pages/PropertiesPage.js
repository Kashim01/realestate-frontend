import React, { useEffect, useState } from "react";
import { Card, Button, Container, Row, Col, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import { sortPropertiesByCity } from "../services/api";

const PropertiesPage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sorting, setSorting] = useState(false);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await fetch("http://fastrealestate.runasp.net/api/properties");
        if (!response.ok) throw new Error("Failed to fetch properties");
        const data = await response.json();
        setProperties(data);
      } catch (error) {
        console.error("Error fetching properties:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  const handleSortByCity = async () => {
    setSorting(true);
    try {
      const res = await sortPropertiesByCity();
      setProperties(res.data);
    } catch (err) {
      alert("Failed to sort properties.");
    } finally {
      setSorting(false);
    }
  };

  if (loading)
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" />
        <p>Loading properties...</p>
      </Container>
    );

  if (properties.length === 0)
    return (
      <Container className="text-center mt-5">
        <h4>No properties available.</h4>
      </Container>
    );

  return (
    <Container className="mt-5 mb-5">
      <h2 className="text-center mb-3 fw-bold">Properties</h2>
      <p className="text-center mb-4 text-muted">
        Discover our wide range of properties to find the perfect home for you.
      </p>

      {/* Sort Button */}
      <div className="text-end mb-3">
        <Button variant="secondary" onClick={handleSortByCity} disabled={sorting}>
          {sorting ? "Sorting..." : "Sort by City"}
        </Button>
      </div>

      <Row>
        {properties.map((property) => (
          <Col md={4} sm={6} xs={12} key={property.id} className="mb-4">
            <Card className="shadow-sm h-100">
              <Card.Img
                variant="top"
                src={
                  property.images && property.images.length > 0
                    ? property.images[0]
                    : "https://via.placeholder.com/400x250?text=No+Image"
                }
                alt={property.title}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>{property.title}</Card.Title>
                <Card.Text className="text-muted">
                  {property.description}
                </Card.Text>
                <Card.Text>
                  <strong>🏠 Type:</strong> {property.type} <br />
                  <strong>📍 Location:</strong> {property.city}, {property.state}
                  <br />
                  <strong>💰 Price:</strong>{" "}
                  {property.isForRent
                    ? `${property.rentPrice} / ${property.rentDuration}`
                    : `₹${property.price.toLocaleString()}`}
                  <br />
                  <strong>👤 Agent:</strong> {property.agentName}
                </Card.Text>
                <Button as={Link} to={`/properties/${property.id}`} variant="primary">
                  More Details
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default PropertiesPage;
