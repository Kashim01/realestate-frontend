// src/pages/PropertyDetailsPage.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { applyForRent } from "../services/api"; // Import from your axios API helper
import "./PropertyDetailsPage.css"; // optional CSS file

const PropertyDetailsPage = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null);
  const [rentStatus, setRentStatus] = useState(null);
  const [rentMsg, setRentMsg] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch(`http://fastrealestate.runasp.net/api/properties/${id}`)
      .then((res) => res.json())
      .then((data) => setProperty(data))
      .catch((err) => console.error("Error fetching property details:", err));
  }, [id]);

  const handleContactAgent = async () => {
    if (!token) {
      alert("Please login first to contact an agent.");
      navigate("/login");
      return;
    }
    try {
      const res = await contactAgentRequest(token, property.id, message);
      setStatus({ success: true, text: res.message });
      setMessage("");
    } catch (err) {
      setStatus({ success: false, text: err.message });
    }
  };

  // ✅ Apply for Rent (calls your axios API)
  const handleApplyRent = async () => {
    if (!token) {
      alert("Please login first to apply for rent.");
      navigate("/login");
      return;
    }
    try {
      const res = await applyForRent({ propertyId: property.id, message: rentMsg });
      // Response could be {message: "..."} or plain string
      let messageText = typeof res.data === "string" ? res.data : res.data.message || "Rent application submitted successfully.";
      setRentStatus({ success: true, text: messageText });
      setRentMsg("");
    } catch (err) {
      let errorMsg = err.response?.data?.message || err.response?.data || err.message || "Failed to apply for rent.";
      setRentStatus({ success: false, text: errorMsg });
    }
  };

  if (!property) {
    return <div className="loading">Loading property details...</div>;
  }

  return (
    <div className="property-details-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="property-header">
        <h2>{property.title}</h2>
        <p>{property.description}</p>
      </div>

      <div className="property-images">
        {property.images?.map((img, index) => (
          <img key={index} src={img} alt={`Property ${index}`} />
        ))}
      </div>

      <div className="property-info">
        <p><strong>🏠 Type:</strong> {property.type}</p>
        <p><strong>📍 Location:</strong> {property.address}, {property.city}, {property.state}</p>
        <p><strong>💰 Price:</strong> ₹{property.price?.toLocaleString()}</p>
        <p><strong>🛏 Bedrooms:</strong> {property.bedrooms}</p>
        <p><strong>🛁 Bathrooms:</strong> {property.bathrooms}</p>
        <p><strong>📏 Area:</strong> {property.area} sq.ft</p>
        <p><strong>📅 Created:</strong> {new Date(property.createdAt).toLocaleDateString()}</p>
        {property.isForRent && (
          <div className="rent-application-box">
            <p><strong>🏷️ Available for Rent:</strong> {property.isAvailable ? "Yes" : "No"}</p>
            <p><strong>🪙 Rent Price:</strong> ₹{property.rentPrice?.toLocaleString()}</p>
            <p><strong>📅 Rent Duration:</strong> {property.rentDuration}</p>
            <textarea
              placeholder="Message for rent application (optional)"
              value={rentMsg}
              onChange={(e) => setRentMsg(e.target.value)}
              className="message-box"
            />
            <button
              className="rent-btn"
              onClick={handleApplyRent}
              disabled={!property.isAvailable}
            >
              Apply for Rent
            </button>
            {rentStatus && (
              <p className={rentStatus.success ? "success-msg" : "error-msg"}>
                {rentStatus.text}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="contact-agent-box">
        <h3>Contact Agent</h3>
        <p><strong>Agent Name:</strong> {property.agentName}</p>
        <textarea
          placeholder="Write a message to the agent (optional)"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="message-box"
        ></textarea>
        <button className="contact-btn" onClick={handleContactAgent}>
          Contact Agent
        </button>
        {status && (
          <p className={status.success ? "success-msg" : "error-msg"}>
            {status.text}
          </p>
        )}
      </div>
    </div>
  );
};

// Helper for individual contact agent POST (still uses fetch for flexibility)
const contactAgentRequest = async (token, propertyId, message = "") => {
  const response = await fetch("http://fastrealestate.runasp.net/api/ContactRequests", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ propertyId, message }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || "Failed to send contact request");
  }
  return await response.json();
};

export default PropertyDetailsPage;
