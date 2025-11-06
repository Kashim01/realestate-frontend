import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { loginUser, saveLoginData } from "../services/api"; // ✅ use your api.js functions

function Login() {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // ✅ Use centralized axios instance
      const res = await loginUser(formData);
      const token = res.data.token;

      if (token) {
        // ✅ Save token + expiry
        saveLoginData(token);

        // ✅ Update global context if used
        login(token);

        alert("✅ Login successful");
        navigate("/");
      } else {
        alert("❌ Token missing in response!");
      }
    } catch (error) {
      console.error("Login Error:", error);
      if (error.response && error.response.status === 401) {
        alert("❌ Invalid username or password.");
      } else {
        alert("❌ Login failed. Check your connection or API server.");
      }
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="mb-4 text-center">Login</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input
            name="username"
            placeholder="Username or Email"
            value={formData.username}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <button className="btn btn-success w-100" type="submit">
          Login
        </button>
      </form>

      <div className="text-center mt-3">
        <button
          className="btn btn-link"
          type="button"
          onClick={() => navigate("/forgot-password")}
          style={{ textDecoration: "underline" }}
        >
          Forgot Password?
        </button>
      </div>
    </div>
  );
}

export default Login;
