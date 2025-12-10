// src/pages/Contact.jsx
import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Contact.css";

export default function Contact() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ FIXED SUBMIT HANDLER
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = {
      name,
      phone,
      email,
      message,
    };

    try {
      const res = await fetch("http://localhost:5000/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");

        navigate("/thank-you"); // ✅ REDIRECT TO THANK YOU PAGE
      } else {
        alert("Failed to send message");
      }
    } catch (error) {
      alert("Server error. Is backend running?");
    }

    setLoading(false);
  };

  return (
    <section className="contact-section">
      <div className="container py-5">
        <h2 className="text-center mb-5">Contact Holy Mary Health Care</h2>
        <div className="row g-4">

          {/* Contact Details */}
          <div className="col-lg-5">
            <div className="contact-card p-4 shadow rounded">
              <h4 className="mb-4" style={{ color: "#1e3a8a" }}>
                Our Contact Information
              </h4>
              <p className="mb-3">
                <FaPhoneAlt className="me-2 text-primary" />
                <a href="tel:+1234567890">+1 (234) 567-890</a>
              </p>
              <p className="mb-3">
                <FaEnvelope className="me-2 text-primary" />
                <a href="mailto:info@holymaryhealthcare.com">
                  info@holymaryhealthcare.com
                </a>
              </p>
              <p className="mb-3">
                <FaMapMarkerAlt className="me-2 text-primary" />
                116 E California Ave, Oklahoma City, OK 73104, USA
              </p>
              <p>
                For non-urgent inquiries, please fill out the form, and our team
                will respond promptly.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <form
              className="contact-form p-4 shadow rounded bg-white"
              onSubmit={handleSubmit}
            >
              <div className="mb-3">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Your Phone Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Your Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows="6"
                  placeholder="Type your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>

              <div className="d-grid">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Google Maps */}
        <div className="map-container mt-5">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3249.586814450733!2d-97.51187562552502!3d35.46502234182301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87b2172739ac1fb5%3A0x92b5f37d37b39dfc!2s116%20E%20California%20Ave%2C%20Oklahoma%20City%2C%20OK%2073104%2C%20USA!5e0!3m2!1sen!2s!4v1764700659234!5m2!1sen!2s"
            width="100%"
            height="450"
            style={{ border: 0, borderRadius: "15px" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Holy Mary Health Care Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
