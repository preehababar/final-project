// src/pages/specialties/SpecialtyTemplate.jsx
import { Link } from "react-router-dom";
import "./Specialty.css"; // ✅ Import CSS here

export default function SpecialtyTemplate({ title, description }) {
  return (
    <section className="specialty-section">
      <div className="specialty-container">
        <h1 className="specialty-title">{title}</h1>
        <p className="specialty-description">{description}</p>
        <Link to="/services" className="back-link">
          ← Back to All Specialties
        </Link>
      </div>
    </section>
  );
}
