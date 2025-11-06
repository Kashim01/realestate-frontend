import React from "react";
import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>🚫 Unauthorized Access</h1>
      <p>You don’t have permission to view this page.</p>
      <Link to="/" style={{ color: "#007bff", textDecoration: "none" }}>
        ⬅ Go Back to Home
      </Link>
    </div>
  );
};

export default Unauthorized;
