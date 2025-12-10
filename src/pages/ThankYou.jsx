import React from "react";
import { useNavigate } from "react-router-dom";

export default function ThankYou() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1 style={{ color: "black", marginBottom: "20px" }}>
        Thank You for Contacting Holy Mary Health Care
      </h1>

      <p style={{ color: "black", fontSize: "18px", maxWidth: "600px" }}>
        Your message has been sent successfully. Our medical team will review
        your inquiry and get back to you as soon as possible.
      </p>

      <button
        onClick={() => navigate("/")}
        style={{
          marginTop: "30px",
          backgroundColor: "#1e3a8a", // ✅ Navy Blue
          color: "white",
          padding: "12px 30px",
          fontSize: "18px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Go Back
      </button>
    </div>
  );
}
