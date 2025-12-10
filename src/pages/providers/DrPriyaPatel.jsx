// src/pages/providers/DrPriyaPatel.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function DrPriyaPatel() {
  return (
    <section style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1 style={{ color: "Black"}} >Dr. Priya Patel</h1>
      <h3>Endocrinologist / Director</h3>
      <p>
        Dr. Priya Patel specializes in endocrinology, managing conditions like diabetes, thyroid disorders, 
        and hormonal imbalances. She emphasizes preventive care, patient education, and personalized treatment plans.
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
