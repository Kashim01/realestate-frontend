import React, { useState, useContext } from "react";
import { Form, Button, Container, Card, Alert } from "react-bootstrap";
import axiosInstance from "../utils/axiosInstance";
import { AuthContext } from "../context/AuthContext";

const CreateRole = () => {
  const [roleName, setRoleName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { user } = useContext(AuthContext);

  // 🧑‍⚖️ Allow only Admin access
  if (user?.role !== "Admin") {
    return (
      <Container className="mt-5">
        <Alert variant="danger">Access Denied: Admins only</Alert>
      </Container>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!roleName.trim()) {
      setError("Role name cannot be empty");
      return;
    }

    try {
      const response = await axiosInstance.post("/api/roles/create-role", roleName, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setMessage(response.data);
      setRoleName("");
    } catch (err) {
      if (err.response && err.response.data) {
        setError(err.response.data);
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <Container className="mt-5" style={{ maxWidth: "500px" }}>
      <Card className="shadow p-4">
        <h3 className="text-center mb-4">🛠️ Create New Role</h3>

        {message && <Alert variant="success">{message}</Alert>}
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="roleName" className="mb-3">
            <Form.Label>Role Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter role name (e.g. Manager, Agent)"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100">
            Create Role
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default CreateRole;
