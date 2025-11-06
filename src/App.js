import React, { useState, useEffect, useContext } from "react";
import {
  Navigate,
  BrowserRouter as Router,
  Route,
  Routes,
} from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import NavigationBar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import ContactPage from "./pages/ContactPage";
import AgentsList from "./pages/AgentsList";
import AddProperty from "./pages/AddProperty";
import PropertiesPage from "./pages/PropertiesPage";
import PropertyDetailsPage from "./pages/PropertyDetailsPage";
import AdminMessages from "./pages/AdminContactMessages";
import SearchResults from "./pages/SearchResults";
import MyProperties from "./pages/MyProperties";
import AgentRequests from "./pages/AgentRequests";
import ContactRequestsPage from "./pages/ContactRequestsPage";
import AllRentApplications from "./pages/AllRentApplications";
import MyRentApplications from "./pages/MyRentApplications";
import PendingRentApplications from "./pages/PendingRentApplications";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import ExternalLoginSuccess from "./pages/ExternalLoginSuccess";

import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ChangePasswordForm from "./pages/ChangePasswordForm";
import RequestAgent from "./pages/RequestAgent";
import PendingAgents from "./pages/PendingAgents";
import ApprovedAgents from "./pages/ApprovedAgents";
import AssignRole from "./pages/AssignRole";
import CreateAgent from "./pages/CreateAgent";
import CreateRole from "./pages/CreateRole";
import GetAgentByCode from "./pages/GetAgentByCode";
import AllUsersWithRoles from "./pages/AllUsersWithRoles";

import Unauthorized from "./pages/Unauthorized";

import { AuthProvider, AuthContext } from "./context/AuthContext";

import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import UpdateUserRoles from './pages/UpdateUserRoles';

// Updated ProtectedRoute: no redirect for unauthorized, show message instead
const ProtectedRoute = ({ children, requiredRole }) => {
  const { token, role, logout } = useContext(AuthContext);

  // Redirect if not logged in
  if (!token) return <Navigate to="/login" />;

  // Check token expiry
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

  // Render access denied if role does not match
  if (requiredRole && role !== requiredRole) {
    return (
      <div className="text-center mt-5 text-danger">
        Access Denied: You do not have permission to view this page.
      </div>
    );
  }

  // Render children if authorized
  return children;
};

function App() {
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const storedRole = localStorage.getItem("role");
      setRole(storedRole);
      setLoading(false);
    }, 400);
  }, []);

  if (loading) {
    return (
      <div
        className="loading-screen d-flex justify-content-center align-items-center"
        style={{ height: "80vh" }}
      >
        <div className="spinner-border" role="status" aria-hidden="true"></div>
        <span className="ms-2 fs-4">Loading...</span>
      </div>
    );
  }

  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <NavigationBar />
          <main className="my-4">
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/properties" element={<PropertiesPage />} />
              <Route path="/properties/:id" element={<PropertyDetailsPage />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/agents" element={<AgentsList />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/external-login-success" element={<ExternalLoginSuccess />} />
              <Route path="/unauthorized" element={<Unauthorized />} />
             <Route path="/admin/update-roles" element={<UpdateUserRoles />} />


              {/* Protected routes */}
              <Route
                path="/my-properties"
                element={
                  <ProtectedRoute requiredRole="Agent">
                    <MyProperties />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/contact-requests"
                element={
                  <ProtectedRoute requiredRole={role === "Agent" || role === "Admin" ? role : null}>
                    {role === "Agent" ? (
                      <AgentRequests userRole={role} />
                    ) : (
                      <ContactRequestsPage userRole={role} />
                    )}
                  </ProtectedRoute>
                }
              />
              <Route
                path="/rent-applications"
                element={
                  <ProtectedRoute requiredRole={role === "Agent" || role === "Admin" ? role : null}>
                    <AllRentApplications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/add-property"
                element={
                  <ProtectedRoute requiredRole={role === "Agent" || role === "Admin" ? role : null}>
                    <AddProperty />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-rent-applications"
                element={
                  <ProtectedRoute requiredRole="User">
                    <MyRentApplications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/pending-rent-applications"
                element={
                  <ProtectedRoute requiredRole={role === "Agent" || role === "Admin" ? role : null}>
                    <PendingRentApplications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/edit-profile"
                element={
                  <ProtectedRoute>
                    <EditProfile />
                  </ProtectedRoute>
                }
              />
              <Route path="/change-password" element={<ChangePasswordForm />} />
              <Route
                path="/request-agent"
                element={
                  <ProtectedRoute>
                    <RequestAgent />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/create-role"
                element={
                  <ProtectedRoute requiredRole="Admin">
                    <CreateRole />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/pending-agents"
                element={
                  <ProtectedRoute requiredRole="Admin">
                    <PendingAgents />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/approved-agents"
                element={
                  <ProtectedRoute requiredRole="Admin">
                    <ApprovedAgents />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/assign-role"
                element={
                  <ProtectedRoute requiredRole="Admin">
                    <AssignRole />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/create-agent"
                element={
                  <ProtectedRoute requiredRole="Admin">
                    <CreateAgent />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/AdminContactMessages"
                element={
                  <ProtectedRoute requiredRole="Admin">
                    <AdminMessages />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/all-users"
                element={
                  <ProtectedRoute requiredRole="Admin">
                    <AllUsersWithRoles />
                  </ProtectedRoute>
                }
              />

              <Route path="/get-agent" element={<GetAgentByCode />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
