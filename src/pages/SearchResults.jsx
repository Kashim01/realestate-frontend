import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { searchPropertiesByTitle } from "../services/api";
import { Card, Row, Col, Container } from "react-bootstrap";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const SearchResults = () => {
  const query = useQuery();
  const title = query.get("title") || "";
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!title) return;
    setLoading(true);
    searchPropertiesByTitle(title)
      .then(res => setResults(res.data))
      .finally(() => setLoading(false));
  }, [title]);

  return (
    <Container>
      <h2 className="mt-4 mb-4">
        Search Results for: <em>{title}</em>
      </h2>
      {loading && <p>Loading...</p>}
      {!loading && results.length === 0 && <p>No properties found.</p>}
      <Row>
        {results.map(p => (
          <Col key={p.id} md={4} className="mb-4">
            <Card>
              <Card.Img variant="top" src={p.images?.[0] || ""} />
              <Card.Body>
                <Card.Title>{p.title}</Card.Title>
                <Card.Text>{p.description}</Card.Text>
                <Link to={`/properties/${p.id}`} className="btn btn-primary">Details</Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default SearchResults;
