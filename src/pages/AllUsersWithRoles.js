import React, { useEffect, useState } from "react";
import { getAllUsersWithRoles } from "../services/api";
import { Card, Table, Badge, Spinner, Alert, Container } from "react-bootstrap";

const AllUsersWithRoles = () => {
  
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      setError("");
      try {
        const res = await getAllUsersWithRoles();
        setUsers(res.data);
      } catch (err) {
        setError(
          err.response?.status === 403
            ? "You do not have admin access."
            : "Failed to load users."
        );
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <h3 className="mb-4 text-center">All Registered Users with Roles</h3>
      <Card>
        <Table striped bordered responsive="sm" className="mb-0">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Agent Code</th>
              <th>Address</th>
              <th>Phone</th>
              <th>Roles</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center">
                  No users found.
                </td>
              </tr>
            )}
            {users.map((user, idx) => (
              <tr key={user.email + idx}>
                <td>{user.fullName}</td>
                <td>{user.email}</td>
                <td>{user.agentCode || "-"}</td>
                <td>{user.address}</td>
                <td>{user.phoneNumber || "-"}</td>
                <td>
                  {user.roles && user.roles.length > 0 ? (
                    user.roles.map((r, i) => (
                      <Badge
                        key={i}
                        bg={
                          r.toLowerCase() === "admin"
                            ? "danger"
                            : r.toLowerCase() === "agent"
                            ? "info"
                            : "secondary"
                        }
                        className="me-1"
                      >
                        {r}
                      </Badge>
                    ))
                  ) : (
                    "-"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </Container>
  );
};

export default AllUsersWithRoles;
