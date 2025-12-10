// src/pages/providers/DrSarahThompson.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function DrSarahThompson() {
  return (
    <section style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1 style={{ color: "Black"}} >Dr. Sarah Thompson</h1>
      <h3>Cardiologist / Owner</h3>
      <p>
        Dr. Sarah Thompson specializes in cardiology with over 15 years of experience. 
        She focuses on heart health, preventive care, and advanced diagnostics including ECGs, 
        echocardiography, stress tests, and hypertension management.
      </p>

      <Link 
        to="/about" 
        style={{
          display: "inline-block",
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#4fa3ff",
          color: "#fff",
          borderRadius: "8px",
          textDecoration: "none",
          transition: "0.3s"
        }}
        onMouseEnter={(e) => e.target.style.backgroundColor = "#0062cc"}
        onMouseLeave={(e) => e.target.style.backgroundColor = "#4fa3ff"}
      >
        &larr; Back to About
      </Link>
    </section>
  );
}
