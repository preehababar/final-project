import { Link } from "react-router-dom";
import "./Services.css"; // We will use CSS for hover effect and card styling

export default function Services() {
  const services = [
    "Anesthesiology",
    "Dermatology",
    "Cardiology",
    "Endocrinology",
    "Gastroenterology",
    "Geriatrics",
    "InfectiousDisease",
    "Nephrology",
    "Neurology",
    "ObstetricsGynecology",
    "OncologyHematology",
    "OrthopedicSurgery",
    "Otolaryngology",
    "Pulmonology",
    "Rheumatology",
    "Urology",
    "VascularSurgery"
    
  ];

  return (
    <section className="services-section">
      <h2 className="services-title">Our Specialties</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <Link
            to={`/${service.replace(/\s+/g, "-").toLowerCase()}`} // URL friendly
            key={index}
            className="service-card"
          >
            <h3>{service}</h3>
            <p>
              Learn More About Specialty. {/* placeholder description */}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
