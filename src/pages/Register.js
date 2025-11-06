import React, { useState } from "react";
import axios from "axios";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook,  } from "react-icons/fa";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    address: "",
    phoneNumber: "",
  });

  const [profileImageFile, setProfileImageFile] = useState(null);
  const [profileImagePreview, setProfileImagePreview] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setProfileImageFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfileImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setProfileImagePreview(null);
    }
  };

  const handleRemoveImage = () => {
    setProfileImageFile(null);
    setProfileImagePreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("FullName", formData.fullName);
    data.append("Email", formData.email);
    data.append("Password", formData.password);
    data.append("Address", formData.address);
    data.append("PhoneNumber", formData.phoneNumber);
    if (profileImageFile) {
      data.append("ProfileImage", profileImageFile);
    }

    try {
      await axios.post("http://fastrealestate.runasp.net/api/Auth/register", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage("✅ Registration successful!");
      setFormData({
        fullName: "",
        email: "",
        password: "",
        address: "",
        phoneNumber: "",
      });
      setProfileImageFile(null);
      setProfileImagePreview(null);
    } catch (error) {
      console.error("Registration error:", error.response?.data || error.message);
      setMessage("❌ Registration failed. Please try again.");
    }
  };

  // External login handlers
  const handleGoogleLogin = () => {
    window.location.href = "http://fastrealestate.runasp.net/api/Auth/ExternalLogin?provider=Google";
  };

  const handleFacebookLogin = () => {
    window.location.href = "http://fastrealestate.runasp.net/api/Auth/ExternalLogin?provider=Facebook";
  };

  

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="text-center mb-4">Create Account</h2>

      {/* Profile Image Preview with remove button */}
      {profileImagePreview && (
        <div className="text-center mb-3 position-relative">
          <img
            src={profileImagePreview}
            alt="Profile Preview"
            style={{
              width: 120,
              height: 120,
              objectFit: "cover",
              borderRadius: "50%",
              display: "inline-block",
            }}
          />
          <button
            type="button"
            onClick={handleRemoveImage}
            className="btn btn-danger btn-sm position-absolute"
            style={{ top: 0, right: "calc(50% - 60px)" }}
          >
            Remove Image
          </button>
        </div>
      )}

      {/* File Input Label */}
      <label
        htmlFor="profileImageInput"
        className="btn btn-outline-primary mb-3 w-100"
        style={{ cursor: "pointer" }}
      >
        {profileImageFile ? profileImageFile.name : "Select Profile Picture"}
      </label>
      <input
        id="profileImageInput"
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          className="form-control mb-3"
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="form-control mb-3"
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="form-control mb-3"
          required
        />
        <input
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          className="form-control mb-3"
          required
        />
        <input
          name="phoneNumber"
          type="tel"
          placeholder="Phone Number"
          value={formData.phoneNumber}
          onChange={handleChange}
          className="form-control mb-3"
          required
        />

        <button className="btn btn-primary w-100" type="submit">
          Register
        </button>
      </form>

      {message && (
        <p className={`mt-3 text-center ${message.startsWith("✅") ? "text-success" : "text-danger"}`}>
          {message}
        </p>
      )}

      {/* Horizontal divider with centered label */}
      <div className="d-flex align-items-center my-4">
        <div className="flex-grow-1" style={{ height: 1, background: "#ddd" }} />
        <div className="px-3 text-muted" style={{ fontWeight: 500, fontSize: 15 }}>
          Other sign up options
        </div>
        <div className="flex-grow-1" style={{ height: 1, background: "#ddd" }} />
      </div>

      {/* External signup icon buttons */}
      <div className="d-flex justify-content-center gap-3 mb-4">
        <button
          type="button"
          title="Sign up with Google"
          className="border border-primary rounded p-2 bg-white"
          style={{ width: 56, height: 56, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30 }}
          onClick={handleGoogleLogin}
        >
          <FcGoogle />
        </button>
        <button
          type="button"
          title="Sign up with Facebook"
          className="border border-primary rounded p-2 bg-white"
          style={{ width: 56, height: 56, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30 }}
          onClick={handleFacebookLogin}
        >
          <FaFacebook color="#1877F3" />
        </button>
      </div>
    </div>
  );
}

export default Register;
