import React, { useEffect, useState } from "react";
import { Container, Form, Button, Alert, Spinner } from "react-bootstrap";
import axios from "axios";

const EditProfile = () => {
  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    address: "",
    phoneNumber: "",
    profileImageUrl: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [removePhoto, setRemovePhoto] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError("");
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setError("You must be logged in to edit your profile.");
          setLoading(false);
          return;
        }
        const res = await axios.get("http://fastrealestate.runasp.net/api/Auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
        setPreviewUrl(res.data.profileImageUrl || "");
      } catch (err) {
        setError("Failed to load profile data.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  // --- Fix: this function is used below for onChange ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    setRemovePhoto(false);
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleRemovePhoto = () => {
    setSelectedFile(null);
    setPreviewUrl("");
    setRemovePhoto(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    let imageUrl = profile.profileImageUrl;

    if (removePhoto) {
      imageUrl = "";
    } else if (selectedFile) {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", selectedFile);

      try {
        const uploadRes = await axios.post(
          "http://fastrealestate.runasp.net/api/Auth/upload-profile-image", // backend endpoint needed
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
        imageUrl = uploadRes.data.imageUrl;
      } catch (err) {
        setError("Image upload failed.");
        setLoading(false);
        return;
      }
    }

    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        "http://fastrealestate.runasp.net/api/Auth/edit-profile",
        { ...profile, profileImageUrl: imageUrl },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess(res.data);
      setLoading(false);
      setRemovePhoto(false);
    } catch (err) {
      setError("Failed to update profile. Please try again.");
      setLoading(false);
    }
  };

  if (loading)
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" />
      </Container>
    );

  return (
    <Container className="my-5" style={{ maxWidth: 600 }}>
      <h3>Edit Profile</h3>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formFullName">
          <Form.Label>Full Name</Form.Label>
          <Form.Control
            type="text"
            name="fullName"
            value={profile.fullName}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formEmail">
          <Form.Label>Email (readonly)</Form.Label>
          <Form.Control
            type="email"
            name="email"
            value={profile.email}
            readOnly
            disabled
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPhoneNumber">
          <Form.Label>Phone Number</Form.Label>
          <Form.Control
            type="text"
            name="phoneNumber"
            value={profile.phoneNumber}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formAddress">
          <Form.Label>Address</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            name="address"
            value={profile.address}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formProfileImageFile">
          <Form.Label>Profile Image</Form.Label>
          <Form.Control
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={removePhoto}
          />
          {previewUrl ? (
            <div style={{ marginTop: 10 }}>
              <img
                src={previewUrl}
                alt="Preview"
                style={{ width: 120, height: 120, borderRadius: "50%" }}
              />
            </div>
          ) : (
            <div
              style={{
                height: 120,
                width: 120,
                borderRadius: "50%",
                marginTop: 10,
                background: "#eee",
                display: "inline-block",
              }}
            >
              {/* Placeholder (no image) */}
            </div>
          )}
          {(previewUrl || profile.profileImageUrl) && (
            <Button
              variant="outline-danger"
              size="sm"
              className="mt-2"
              onClick={handleRemovePhoto}
            >
              Remove Photo
            </Button>
          )}
        </Form.Group>

        <Button variant="primary" type="submit">
          Save Changes
        </Button>
      </Form>
    </Container>
  );
};

export default EditProfile;
