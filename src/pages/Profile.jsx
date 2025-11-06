import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Badge, Spinner, Container, Alert, Button } from "react-bootstrap";
import axios from "axios";
import { FaPen } from "react-icons/fa";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError("");
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("You must be logged in to view your profile.");
          setLoading(false);
          return;
        }
        const res = await axios.get("http://fastrealestate.runasp.net/api/Auth/profile", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProfile(res.data);
      } catch (err) {
        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChangePassword = () => {
    navigate("/change-password");
  };

  const handleEditProfile = () => {
    navigate("/edit-profile");
  };

  if (loading)
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" />
      </Container>
    );

  if (error)
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );

  if (!profile) return null;

  return (
    <Container className="my-5" style={{ maxWidth: 600 }}>
      <Card className="shadow p-4">
        <div className="text-center mb-3" style={{ position: "relative", display: "inline-block" }}>
          <img
            src={profile.profileImageUrl || "https://via.placeholder.com/135"}
            alt="Profile"
            style={{
              width: 135,
              height: 135,
              borderRadius: "50%",
              objectFit: "cover",
              boxShadow: "0 2px 10px #0001"
            }}
          />
          {/* Pen Icon Overlayed */}
          <FaPen
            style={{
              position: "absolute",
              top: "14px",
              right: "30px",
              background: "white",
              borderRadius: "50%",
              padding: "6px",
              boxShadow: "0 2px 6px #0003",
              cursor: "pointer"
            }}
            size={28}
            onClick={handleEditProfile}
            title="Edit profile"
          />
        </div>
        <Card.Body>
          <Card.Title className="fw-bold text-center mb-2" style={{ fontSize: "1.85rem" }}>
            {profile.fullName}
          </Card.Title>
          {profile.roles && profile.roles.length > 0 && (
            <div className="text-center mb-3">
              {profile.roles.map((role) => (
                <Badge bg="info" key={role} className="me-1">
                  {role}
                </Badge>
              ))}
              {profile.agentCode && (
                <Badge bg="secondary" className="ms-2">
                  Agent #{profile.agentCode}
                </Badge>
              )}
            </div>
          )}
          <div className="mb-2">
            <strong>Email:</strong> {profile.email}
          </div>
          <div className="mb-2">
            <strong>Address:</strong> {profile.address}
          </div>
          <div className="mb-2">
            <strong>Phone:</strong> {profile.phoneNumber || "N/A"}
          </div>
          <div className="d-flex justify-content-center mt-4">
            <Button variant="primary" onClick={handleChangePassword}>
              Change Password
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Profile;
