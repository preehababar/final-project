// src/pages/providers/ProviderTemplate.jsx
import React from "react";
import "./ProviderTemplate.css";

export default function ProviderTemplate({ name, title, bio, image }) {
  return (
    <section className="provider-page">
      <div className="provider-hero">
        <img src={image} alt={name} className="provider-photo" />
        <div className="provider-info">
          <h1>{name}</h1>
          <h3>{title}</h3>
        </div>
      </div>
      <div className="provider-bio">
        <h2>About {name}</h2>
        <p>{bio}</p>
      </div>
    </section>
  );
}
