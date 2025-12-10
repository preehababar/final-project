import React from "react";
import { Link } from "react-router-dom"; // <-- import Link
import "./About.css";
import drSarah from "../assets/images/dr_sarah.jpg";
import drMichael from "../assets/images/dr_michael.jpg";
import drPriya from "../assets/images/dr_priya.jpg";


export default function About() {
  return (
    <section className="about-page">
      <div className="about-hero">
        <h1>About Holy Mary Health Care</h1>
        <p>
          
          Providing compassionate, high-quality healthcare for our community for over 25 years.
At Holy Mary Health Care, our mission is to deliver patient-centered care that improves health outcomes and enhances lives.
          </p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2>Our Mission</h2>
          <p>At Holy Mary Health Care, our mission is to provide exceptional medical care while fostering a 
            caring and supportive environment. We prioritize patient safety, wellness, and overall quality of life.
          </p>
        </div>

       <div className="about-section team-section">
  <h2>Meet Our Team</h2>
  <div className="team-grid">
    {/* Dr. Sarah Thompson */}
    <Link to="/providers/dr-sarah-thompson" className="team-member">
      <img
        src={drSarah}
        alt="Dr. Sarah Thompson"
        className="team-photo"
      />
      <h3>Dr. Sarah Thompson</h3>
      <p>Cardiologist / Owner</p>
    </Link>

    {/* Dr. Michael Lee */}
    <Link to="/providers/dr-michael-lee" className="team-member">
      <img
        src={drMichael}
        alt="Dr. Michael Lee"
        className="team-photo"
      />
      <h3>Dr. Michael Lee</h3>
      <p>Dermatologist / CEO</p>
    </Link>

    {/* Dr. Priya Patel */}
    <Link to="/providers/dr-priya-patel" className="team-member">
      <img
        src={drPriya}
        alt="Dr. Priya Patel"
        className="team-photo"
      />
      <h3>Dr. Priya Patel</h3>
      <p>Endocrinologist / Director</p>
    </Link>
  </div>
</div>
 </div>
    </section>
  );
}
