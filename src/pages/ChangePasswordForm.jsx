import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Form, Button, Alert, Container, Spinner } from "react-bootstrap";
import { changePassword } from "../services/api";

const ChangePasswordForm = () => {
  // Read email and token from URL
  const [searchParams] = useSearchParams();
  const emailParam = searchParams.get("email") || "";
  const token = searchParams.get("token") || "";

  // Form state
  const [formData, setFormData] = useState({
    UserId: emailParam,
    CurrentPassword: "",
    NewPassword: "",
    ConfirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (formData.NewPassword !== formData.ConfirmPassword) {
      setError("New Password and Confirm Password must match");
      return;
    }

    setLoading(true);
    try {
      const response = await changePassword({
        UserId: formData.UserId,
        CurrentPassword: formData.CurrentPassword,
        NewPassword: formData.NewPassword,
        ConfirmPassword: formData.ConfirmPassword,
        token: token // Pass token if your backend requires it!
      });
      setMessage(response.data || "Password changed successfully");
    } catch (err) {
      const data = err.response?.data;
      if (data) {
        if (Array.isArray(data)) {
          setError(data.join(", "));
        } else if (data.errors) {
          const allErrors = Object.values(data.errors).flat();
          setError(allErrors.join(", "));
        } else if (typeof data === "string") {
          setError(data);
        } else {
          setError(JSON.stringify(data));
        }
      } else {
        setError("Failed to change password");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container style={{ maxWidth: "400px" }} className="mt-4">
      <h3>Change Password</h3>
      {message && <Alert variant="success">{message}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formUserId">
          <Form.Label>User Id (Email)</Form.Label>
          <Form.Control
            type="email"
            name="UserId"
            value={formData.UserId}
            readOnly
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formCurrentPassword">
          <Form.Label>Current Password</Form.Label>
          <Form.Control
            type="password"
            name="CurrentPassword"
            value={formData.CurrentPassword}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formNewPassword">
          <Form.Label>New Password</Form.Label>
          <Form.Control
            type="password"
            name="NewPassword"
            value={formData.NewPassword}
            onChange={handleChange}
            required
            minLength={8}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formConfirmPassword">
          <Form.Label>Confirm Password</Form.Label>
          <Form.Control
            type="password"
            name="ConfirmPassword"
            value={formData.ConfirmPassword}
            onChange={handleChange}
            required
            minLength={8}
          />
        </Form.Group>

        <Button variant="primary" type="submit" disabled={loading}>
          {loading ? (
            <>
              <Spinner animation="border" size="sm" /> Changing Password...
            </>
          ) : (
            "Change Password"
          )}
        </Button>
      </Form>
    </Container>
  );
};

export default ChangePasswordForm;
