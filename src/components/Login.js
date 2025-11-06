import React, { useState } from "react";
import api from "../services/api"; // Uses REACT_APP_API_URL from .env

const Login = () => {
  const [formData, setFormData] = useState({
    email: "", // backend usually expects email, not username
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send login request via axios instance from services/api.js
      const res = await api.post("/api/Auth/login", formData);

      // Store token and show message
      localStorage.setItem("token", res.data.token);
      setMessage("✅ Logged in successfully!");
    } catch (err) {
      console.error("Login error:", err);
      setMessage("❌ Invalid credentials or server error");
    }
  };

  return (
    <div className="container my-4">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="form-control mb-2"
          required
        />
        <button className="btn btn-success" type="submit">
          Login
        </button>
      </form>
      <p className="mt-2">{message}</p>
    </div>
  );
};

export default Login;
