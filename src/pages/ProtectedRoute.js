import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { AuthContext } from "./context/AuthContext";

const ProtectedRoute = ({ children, requiredRole }) => {
  const { token, role, logout } = useContext(AuthContext);

  // Redirect unauthenticated users to login
  if (!token) return <Navigate to="/login" />;

  try {
    const decoded = jwtDecode(token);
    if (decoded.exp * 1000 < Date.now()) {
      logout();
      return <Navigate to="/login" />;
    }
  } catch {
    logout();
    return <Navigate to="/login" />;
  }

  // Show access denied message if role does not match
  if (requiredRole && role !== requiredRole) {
    return (
      <div style={{ padding: "2rem", textAlign: "center", color: "red" }}>
        Access Denied: You do not have permission to view this page.
      </div>
    );
  }

  // Render child components if authorized
  return children;
};

export default ProtectedRoute;
