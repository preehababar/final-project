// src/pages/Home.jsx
import React from "react";
import "./Home.css";
import bgImage from "./Hero.jpg"; // make sure Hero.jpg is in the same folder

export default function Home() {
  return (
    <section
      className="home-hero"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Welcome to Holy Mary Health Care</h1>
        <p>
          Holy Mary Health Care has been proudly serving our community for over
          25 years, providing compassionate, high-quality healthcare with a
          patient-first approach. Our experienced team of doctors is dedicated
          to your wellness and peace of mind.
        </p>
        <a href="/contact" className="hero-btn">
          Book an Appointment
        </a>
      </div>
    </section>
  );
}
