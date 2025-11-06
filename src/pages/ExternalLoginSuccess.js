import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ExternalLoginSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    // Parse ?token=<token> from location
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (token) {
      localStorage.setItem("token", token);
      // Optionally fetch user info or roles here for context!
      setTimeout(() => {
        navigate("/profile"); // redirect after short delay
      }, 2000);
    }
  }, [navigate]);

  return (
    <div className="container d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "60vh" }}>
      <div className="text-center p-4 rounded shadow mt-5 bg-success text-white" style={{ maxWidth: 400 }}>
        <h3 className="mb-3">Social Sign-In Successful!</h3>
        <p>
          You have logged in using your social account.
          <br />
          Redirecting to your Profile...
        </p>
        <div className="spinner-border text-light mt-3" role="status"></div>
      </div>
    </div>
  );
}

export default ExternalLoginSuccess;
