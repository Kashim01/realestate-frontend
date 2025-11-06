import React, { createContext, useState, useEffect, useCallback, useRef } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const logoutTimer = useRef(null);

  // Logout: clears everything and redirects if needed
  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("token_expiry");
    localStorage.removeItem("role");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
    setRole(null);

    if (logoutTimer.current) {
      clearTimeout(logoutTimer.current);
      logoutTimer.current = null;
    }

    console.log("🚪 Logged out — session expired or user manually logged out.");
  }, []);

  // Check token expiry
  const isTokenExpired = (jwtToken) => {
    try {
      const decoded = jwtDecode(jwtToken);
      if (!decoded.exp) return true;
      return decoded.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  };

  // Decode token and set session timer
  const handleToken = useCallback(
    (jwtToken) => {
      try {
        const decoded = jwtDecode(jwtToken);

        // Extract claims safely
        const email =
          decoded.email ||
          decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"] ||
          decoded.Email ||
          decoded["sub"] ||
          "";
        const roles =
          decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
        const userRole = Array.isArray(roles) ? roles[0] : roles;

        // Set state
        const userObj = { ...decoded, email };
        setUser(userObj);
        setRole(userRole);
        setToken(jwtToken);

        localStorage.setItem("role", userRole);
        localStorage.setItem("user", JSON.stringify(userObj));

        // Auto logout timer
        const expirationTime = decoded.exp * 1000;
        const remainingTime = expirationTime - Date.now();

        if (remainingTime <= 0) {
          logout();
        } else {
          if (logoutTimer.current) clearTimeout(logoutTimer.current);
          logoutTimer.current = setTimeout(() => {
            alert("⚠️ Session expired. Please login again.");
            logout();
            window.location.href = "/login";
          }, remainingTime);
        }
      } catch (error) {
        console.error("Invalid token:", error);
        logout();
      }
    },
    [logout]
  );

  // Restore session on page refresh
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedExpiry = localStorage.getItem("token_expiry");
    const savedUser = localStorage.getItem("user");
    const savedRole = localStorage.getItem("role");
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedRole) setRole(savedRole);
    if (savedToken && savedExpiry) {
      if (Date.now() > Number(savedExpiry)) {
        logout();
      } else if (isTokenExpired(savedToken)) {
        logout();
      } else {
        handleToken(savedToken);
      }
    }
  }, [handleToken, logout]);

  // Login function
  const login = (jwtToken) => {
    try {
      const decoded = jwtDecode(jwtToken);
      const expiryTime = decoded.exp * 1000;

      const email =
        decoded.email ||
        decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"] ||
        decoded.Email ||
        decoded["sub"] ||
        "";
      const roles =
        decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
      const userRole = Array.isArray(roles) ? roles[0] : roles;

      const userObj = { ...decoded, email };

      localStorage.setItem("token", jwtToken);
      localStorage.setItem("token_expiry", expiryTime);
      localStorage.setItem("role", userRole);
      localStorage.setItem("user", JSON.stringify(userObj));
      setUser(userObj);
      setRole(userRole);
      setToken(jwtToken);

      handleToken(jwtToken);
    } catch (err) {
      console.error("Login token error:", err);
    }
  };

  return (
    <AuthContext.Provider value={{ token, user, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
