import React, { useState } from "react";
import { Form, Button, Container, Alert, Spinner } from "react-bootstrap";
import { addProperty } from "../services/api";

const AddProperty = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "",
    address: "",
    city: "",
    state: "",
    price: "",
    isForRent: false,
    rentPrice: "",
    rentDuration: "",
    bedrooms: "",
    bathrooms: "",
    area: "",
  });

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // ✅ Add or replace selected images + reset input value for new uploads
  const handleImageChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setImages((prev) => [...prev, ...selectedFiles]);
    e.target.value = ""; // ✅ Reset file input to allow re-upload
  };

  // ✅ Remove individual image
  const handleRemoveImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });
      images.forEach((img) => data.append("Images", img));

      const response = await addProperty(data);
      setMessage(response.data || "Property added successfully!");

      // Reset all fields
      setFormData({
        title: "",
        description: "",
        type: "",
        address: "",
        city: "",
        state: "",
        price: "",
        isForRent: false,
        rentPrice: "",
        rentDuration: "",
        bedrooms: "",
        bathrooms: "",
        area: "",
      });
      setImages([]);
    } catch (err) {
      console.error("Error adding property:", err);
      setError(
        err.response?.data || "Failed to add property. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="my-5">
      <h2 className="text-center fw-bold mb-4 text-primary">
        Add New Property
      </h2>

      {message && <Alert variant="success">{message}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit}>
        {/* ==== Text Inputs ==== */}
        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            name="description"
            rows={3}
            value={formData.description}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Type</Form.Label>
          <Form.Control
            name="type"
            placeholder="e.g. Apartment, Villa"
            value={formData.type}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Address</Form.Label>
          <Form.Control
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>City</Form.Label>
          <Form.Control
            name="city"
            value={formData.city}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>State</Form.Label>
          <Form.Control
            name="state"
            value={formData.state}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Price</Form.Label>
          <Form.Control
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Check
            type="checkbox"
            name="isForRent"
            label="Is for Rent?"
            checked={formData.isForRent}
            onChange={handleChange}
          />
        </Form.Group>

        {formData.isForRent && (
          <>
            <Form.Group className="mb-3">
              <Form.Label>Rent Price</Form.Label>
              <Form.Control
                type="number"
                name="rentPrice"
                value={formData.rentPrice}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Rent Duration</Form.Label>
              <Form.Control
                name="rentDuration"
                value={formData.rentDuration}
                onChange={handleChange}
              />
            </Form.Group>
          </>
        )}

        <Form.Group className="mb-3">
          <Form.Label>Bedrooms</Form.Label>
          <Form.Control
            type="number"
            name="bedrooms"
            value={formData.bedrooms}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Bathrooms</Form.Label>
          <Form.Control
            type="number"
            name="bathrooms"
            value={formData.bathrooms}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Area (sq ft)</Form.Label>
          <Form.Control
            type="number"
            name="area"
            value={formData.area}
            onChange={handleChange}
          />
        </Form.Group>

        {/* ==== Image Upload Section ==== */}
        <Form.Group className="mb-3">
          <Form.Label>Property Images</Form.Label>
          <Form.Control
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
          />
          {images.length > 0 && (
            <div className="mt-3">
              <strong>Selected Images:</strong>
              <div className="d-flex flex-wrap mt-2">
                {images.map((img, index) => (
                  <div
                    key={index}
                    className="position-relative me-3 mb-3"
                    style={{ width: "100px" }}
                  >
                    <img
                      src={URL.createObjectURL(img)}
                      alt="preview"
                      style={{
                        width: "100px",
                        height: "100px",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                    <Button
                      variant="danger"
                      size="sm"
                      className="position-absolute top-0 end-0"
                      onClick={() => handleRemoveImage(index)}
                    >
                      ×
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Form.Group>

        {/* ==== Submit ==== */}
        <div className="text-center">
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? (
              <>
                <Spinner
                  as="span"
                  animation="border"
                  size="sm"
                  className="me-2"
                />
                Uploading...
              </>
            ) : (
              "Add Property"
            )}
          </Button>
        </div>
      </Form>
    </Container>
  );
};

export default AddProperty;
