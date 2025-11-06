import axios from "axios";

// Base API URL - update if needed or set via .env
const API_URL = process.env.REACT_APP_API_URL ;

// Create Axios instance
const api = axios.create({
  baseURL: `${API_URL}/api`,
});

// Public endpoints that do NOT require auth token
const PUBLIC_ENDPOINTS = [
  "/Auth/forgot-password",
  "/Auth/change-password",
  "/Auth/reset-password",
  "/Auth/login",
  "/Auth/register",
];

// Helper to check if endpoint is public
function isPublicEndpoint(url) {
  return PUBLIC_ENDPOINTS.some((ep) => url?.includes(ep));
}

// Request interceptor: add Bearer token except for public endpoints
api.interceptors.request.use(
  (config) => {
    if (!isPublicEndpoint(config.url)) {
      const token = localStorage.getItem("token");
      const tokenExpiry = localStorage.getItem("tokenExpiry");
      if (token) {
        if (tokenExpiry && new Date() > new Date(tokenExpiry)) {
          handleSessionExpired();
          return Promise.reject(new Error("Session expired. Please log in again."));
        }
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401 Unauthorized on protected endpoints
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const { config, response } = error;
    if (response && response.status === 401 && !isPublicEndpoint(config.url)) {
      handleSessionExpired();
    }
    return Promise.reject(error);
  }
);

// Handle session expiration
function handleSessionExpired() {
  alert("Your session has expired. Please log in again.");
  localStorage.removeItem("token");
  localStorage.removeItem("tokenExpiry");
  window.location.href = "/login";
}

// Save token and expiry from JWT
export const saveLoginData = (token) => {
  localStorage.setItem("token", token);
  const decoded = JSON.parse(atob(token.split(".")[1]));
  const expiryDate = new Date(decoded.exp * 1000);
  localStorage.setItem("tokenExpiry", expiryDate);
};

// ======= API CALLS =======

// Auth routes
export const registerUser = (formData) =>
  api.post("/Auth/register", formData, { headers: { "Content-Type": "multipart/form-data" } });

export const loginUser = (data) => api.post("/Auth/login", data);

export const forgotPassword = (data) => api.post("/Auth/forgot-password", data);

export const changePassword = (data) => api.post("/Auth/change-password", data);

export const uploadProfileImage = (formData) =>
  api.post("/Auth/upload-profile-image", formData, { headers: { "Content-Type": "multipart/form-data" } });

export const editProfile = (data) => api.put("/Auth/edit-profile", data);

export const getProfile = () => api.get("/Auth/profile");

// Role management (Admin)
export const createRole = (roleName) =>
  api.post(
    "/Auth/create-role",
    { roleName }, // key must be roleName, matching backend model
    {
      headers: { "Content-Type": "application/json" },
    }
  );


export const assignRole = (email, roleName, phoneNumber) =>
  api.post("/Auth/assign-role", null, { params: { email, roleName, phoneNumber } });

// Agent management
export const createAgent = (data) => api.post("/Auth/create-agent", data);

export const getAllAgents = () => api.get("/Auth/list");

export const getApprovedAgents = () => api.get("/Agent/ApprovedAgents");

export const getAgentByCode = (agentCode) => api.get(`/Auth/agent/${agentCode}`);

// Other endpoints
export const getAgents = () => api.get("/Agent");
export const getProperties = () => api.get("/Property");

// Property (multipart form)
export const addProperty = (formData) =>
  api.post("/Properties", formData, { headers: { "Content-Type": "multipart/form-data" } });

// Contact
export const sendContactMessage = (data) => api.post("/Contact/send", data);
export const getAllContactMessages = () => api.get("/Contact/all");
export const respondToContactMessage = (id, responseText) =>
  api.put(`/Contact/respond/${id}`, JSON.stringify(responseText), { headers: { "Content-Type": "application/json" } });
export const deleteContactMessage = (id) => api.delete(`/Contact/delete/${id}`);

// Contact Requests
export const getAgentRequests = () => api.get("/ContactRequests/agent");
export const getAllContactRequests = () => api.get("/ContactRequests/admin");
export const markRequestContacted = (id) => api.put(`/ContactRequests/${id}/mark-contacted`);

// Rent Applications
export const applyForRent = (data) => api.post("/RentApplications", data);
export const getAllRentApplications = () => api.get("/RentApplications/all");
export const getPendingRentApplications = () => api.get("/RentApplications/pending");
export const getMyRentApplications = () => api.get("/RentApplications/my-requests");
export const respondToRentApplication = (data) => api.put("/RentApplications/respond", data);

// Property search and sort
export const searchPropertiesByTitle = (title) => api.get(`/properties/search`, { params: { title } });
export const sortPropertiesByCity = () => api.get("/properties/sort", { params: { by: "city" } });

// Agent properties
export const getMyAgentProperties = () => api.get("/Agent/my-properties");
// Add this function to your api.js service file
export const getAllUsersWithRoles = () => api.get('/Auth/users-with-roles');

// Role management (Admin) - update user roles (remove roles)
export const updateUserRoles = (email, rolesToRemove) =>
  api.post(
    "/Auth/update-roles",
    { email, rolesToRemove },
    { headers: { "Content-Type": "application/json" } }
  );


export default api;
