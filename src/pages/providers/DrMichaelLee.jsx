// src/pages/providers/DrMichaelLee.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function DrMichaelLee() {
  return (
    <section style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1 style={{ color: "Black"}}>Dr. Michael Lee</h1>
      <h3>Dermatologist / CEO</h3>
      <p>
        Dr. Michael Lee is a board-certified dermatologist with extensive experience in 
        treating skin conditions, cosmetic dermatology, and preventive skin care. 
        He is the CEO of Holy Mary Health Care and focuses on improving patient care standards.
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
